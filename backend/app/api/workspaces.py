"""
Knowledge Base (Workspace) CRUD API endpoints.
"""
import logging

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from app.core.deps import get_db
from app.core.exceptions import NotFoundError
from app.models.knowledge_base import KnowledgeBase
from app.models.document import Document, DocumentStatus
from app.models.chat_message import ChatMessage
from app.models.user import User
from app.schemas.workspace import (
    WorkspaceCreate,
    WorkspaceUpdate,
    WorkspaceResponse,
    WorkspaceSummary,
)

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/workspaces", tags=["workspaces"])


async def _enrich_response(db: AsyncSession, kb: KnowledgeBase) -> WorkspaceResponse:
    """Build WorkspaceResponse with computed counts."""
    total = await db.execute(
        select(func.count(Document.id)).where(Document.workspace_id == kb.id)
    )
    indexed = await db.execute(
        select(func.count(Document.id)).where(
            Document.workspace_id == kb.id,
            Document.status == DocumentStatus.INDEXED,
        )
    )
    return WorkspaceResponse(
        id=kb.id,
        name=kb.name,
        description=kb.description,
        system_prompt=kb.system_prompt,
        kg_language=kb.kg_language,
        kg_entity_types=kb.kg_entity_types,
        document_count=total.scalar() or 0,
        indexed_count=indexed.scalar() or 0,
        archived=kb.archived,
        created_at=kb.created_at,
        updated_at=kb.updated_at,
    )


@router.get("", response_model=list[WorkspaceResponse])
async def list_workspaces(db: AsyncSession = Depends(get_db)):
    """List all knowledge bases."""
    result = await db.execute(
        select(KnowledgeBase).order_by(KnowledgeBase.updated_at.desc())
    )
    kbs = result.scalars().all()
    return [await _enrich_response(db, kb) for kb in kbs]


@router.post("", response_model=WorkspaceResponse, status_code=status.HTTP_201_CREATED)
async def create_workspace(
    body: WorkspaceCreate,
    db: AsyncSession = Depends(get_db),
):
    """Create a new knowledge base."""
    # Enforce unique workspace names
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.name == body.name)
    )
    existing = result.scalar_one_or_none()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A workspace with this name already exists."
        )

    kb = KnowledgeBase(
        name=body.name,
        description=body.description,
        kg_language=body.kg_language,
        kg_entity_types=body.kg_entity_types,
    )
    db.add(kb)
    await db.commit()
    await db.refresh(kb)
    return await _enrich_response(db, kb)


@router.get("/dashboard/stats")
async def get_dashboard_stats(db: AsyncSession = Depends(get_db)):
    """Fetch global real-time stats from database tables."""
    # 1. Total workspaces
    kbs_count = await db.execute(select(func.count(KnowledgeBase.id)))
    num_kbs = kbs_count.scalar() or 0

    # 2. Total documents & storage usage
    docs_result = await db.execute(
        select(
            func.count(Document.id),
            func.sum(Document.file_size)
        )
    )
    docs_row = docs_result.fetchone()
    num_docs = docs_row[0] if docs_row and docs_row[0] is not None else 0
    storage_bytes = docs_row[1] if docs_row and docs_row[1] is not None else 0

    # 3. Total chunks & processing time
    chunks_result = await db.execute(
        select(
            func.sum(Document.chunk_count),
            func.sum(Document.processing_time_ms)
        )
    )
    chunks_row = chunks_result.fetchone()
    num_chunks = chunks_row[0] if chunks_row and chunks_row[0] is not None else 0
    total_time_ms = chunks_row[1] if chunks_row and chunks_row[1] is not None else 0

    # 4. Total chat queries / messages
    messages_result = await db.execute(select(func.count(ChatMessage.id)))
    num_messages = messages_result.scalar() or 0

    # 5. Total active users
    users_result = await db.execute(select(func.count(User.id)))
    num_users = users_result.scalar() or 0

    # 6. Recent activity (last 5 uploaded documents)
    recent_docs_result = await db.execute(
        select(Document).order_by(Document.created_at.desc()).limit(5)
    )
    recent_docs = recent_docs_result.scalars().all()
    recent_activity = [
        {
            "id": doc.id,
            "filename": doc.original_filename,
            "file_size": doc.file_size,
            "status": doc.status.value,
            "created_at": doc.created_at.isoformat(),
        }
        for doc in recent_docs
    ]

    return {
        "num_kbs": num_kbs,
        "num_docs": num_docs,
        "num_chunks": num_chunks,
        "num_messages": num_messages,
        "num_users": num_users,
        "storage_bytes": storage_bytes,
        "total_time_ms": total_time_ms,
        "recent_activity": recent_activity
    }


@router.get("/summary", response_model=list[WorkspaceSummary])
async def list_workspace_summaries(db: AsyncSession = Depends(get_db)):
    """Compact list for dropdown selectors."""
    result = await db.execute(
        select(KnowledgeBase).order_by(KnowledgeBase.name)
    )
    kbs = result.scalars().all()
    summaries = []
    for kb in kbs:
        cnt = await db.execute(
            select(func.count(Document.id)).where(Document.workspace_id == kb.id)
        )
        summaries.append(WorkspaceSummary(
            id=kb.id, name=kb.name, document_count=cnt.scalar() or 0, archived=kb.archived
        ))
    return summaries


@router.get("/{workspace_id}", response_model=WorkspaceResponse)
async def get_workspace(
    workspace_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Get a knowledge base by ID."""
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.id == workspace_id)
    )
    kb = result.scalar_one_or_none()
    if kb is None:
        raise NotFoundError("KnowledgeBase", workspace_id)
    return await _enrich_response(db, kb)


@router.put("/{workspace_id}", response_model=WorkspaceResponse)
async def update_workspace(
    workspace_id: int,
    body: WorkspaceUpdate,
    db: AsyncSession = Depends(get_db),
):
    """Update a knowledge base name/description."""
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.id == workspace_id)
    )
    kb = result.scalar_one_or_none()
    if kb is None:
        raise NotFoundError("KnowledgeBase", workspace_id)

    if body.name is not None:
        kb.name = body.name
    if body.description is not None:
        kb.description = body.description
    if body.system_prompt is not None:
        # Empty string → reset to default (None)
        kb.system_prompt = body.system_prompt or None
    if body.kg_language is not None:
        kb.kg_language = body.kg_language or None
    if body.kg_entity_types is not None:
        kb.kg_entity_types = body.kg_entity_types or None

    await db.commit()
    await db.refresh(kb)
    return await _enrich_response(db, kb)


@router.delete("/{workspace_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_workspace(
    workspace_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Delete a knowledge base and all its documents."""
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.id == workspace_id)
    )
    kb = result.scalar_one_or_none()
    if kb is None:
        raise NotFoundError("KnowledgeBase", workspace_id)

    # Clean up vector store and KG data
    try:
        from app.services.vector_store import get_vector_store
        vs = get_vector_store(workspace_id)
        vs.delete_collection()
    except Exception as e:
        logger.warning(f"Failed to delete vector collection for workspace {workspace_id}: {e}")

    try:
        from app.services.knowledge_graph_service import KnowledgeGraphService
        kg = KnowledgeGraphService(workspace_id)
        await kg.delete_project_data()
    except Exception as e:
        logger.warning(f"Failed to delete KG data for workspace {workspace_id}: {e}")

    # Clean up image files
    import shutil
    from app.core.config import settings
    images_dir = settings.BASE_DIR / "data" / "docling" / f"kb_{workspace_id}"
    if images_dir.exists():
        shutil.rmtree(images_dir, ignore_errors=True)

    await db.delete(kb)
    await db.commit()


@router.post("/{workspace_id}/archive", response_model=WorkspaceResponse)
async def archive_workspace(
    workspace_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Archive a knowledge base."""
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.id == workspace_id)
    )
    kb = result.scalar_one_or_none()
    if kb is None:
        raise NotFoundError("KnowledgeBase", workspace_id)
    
    kb.archived = True
    await db.commit()
    await db.refresh(kb)
    return await _enrich_response(db, kb)


@router.post("/{workspace_id}/unarchive", response_model=WorkspaceResponse)
async def unarchive_workspace(
    workspace_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Unarchive a knowledge base."""
    result = await db.execute(
        select(KnowledgeBase).where(KnowledgeBase.id == workspace_id)
    )
    kb = result.scalar_one_or_none()
    if kb is None:
        raise NotFoundError("KnowledgeBase", workspace_id)
    
    kb.archived = False
    await db.commit()
    await db.refresh(kb)
    return await _enrich_response(db, kb)

