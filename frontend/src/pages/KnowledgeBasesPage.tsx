import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { useWorkspaces, useCreateWorkspace, useDeleteWorkspace } from "@/hooks/useWorkspaces";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import {
  Plus,
  Database,
  FileText,
  Trash2,
  MoreHorizontal,
  X,
  Sparkles,
  Cpu,
  Layers,
  Eye,
  ArrowRight,
  Network,
  Users,
  HardDrive,
  MessageSquare,
  Clock,
  Activity,
  FileCheck,
} from "lucide-react";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import type { KnowledgeBase } from "@/types";

export function KnowledgeBasesPage() {
  const navigate = useNavigate();
  const { data: workspaces, isLoading } = useWorkspaces();
  const createWorkspace = useCreateWorkspace();
  const deleteWorkspace = useDeleteWorkspace();
  const [showNewWorkspace, setShowNewWorkspace] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const { data: dashboardStats } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => api.get<{
      num_kbs: number;
      num_docs: number;
      num_chunks: number;
      num_messages: number;
      num_users: number;
      storage_bytes: number;
      total_time_ms: number;
      recent_activity: Array<{
        id: number;
        filename: string;
        file_size: number;
        status: string;
        created_at: string;
      }>;
    }>("/workspaces/dashboard/stats"),
    refetchInterval: 10000,
  });

  const formatBytes = (bytes: number) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  // Close menu on outside click
  useEffect(() => {
    if (openMenu === null) return;
    const close = () => setOpenMenu(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [openMenu]);

  const handleCreateWorkspace = async () => {
    if (!newWorkspaceName.trim()) return;
    try {
      const ws = await createWorkspace.mutateAsync({ name: newWorkspaceName });
      toast.success("Knowledge base created");
      setNewWorkspaceName("");
      setShowNewWorkspace(false);
      navigate(`/knowledge-bases/${ws.id}`);
    } catch {
      toast.error("Failed to create knowledge base");
    }
  };

  const handleDeleteWorkspace = async (id: number) => {
    try {
      await deleteWorkspace.mutateAsync(id);
      toast.success("Knowledge base deleted");
    } catch {
      toast.error("Failed to delete knowledge base");
    }
    setDeleteConfirm(null);
  };

  const formatDate = (dateStr: string) => {
    let dStr = dateStr;
    if (dStr && !dStr.endsWith("Z") && !dStr.includes("+")) {
      dStr += "Z";
    }
    const date = new Date(dStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="h-full overflow-y-auto bg-background/50">
      {/* Premium Hero Banner */}
      <div className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 via-secondary/10 to-transparent py-16 px-6 sm:px-12">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="max-w-5xl mx-auto relative z-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Generation Knowledge Discovery</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
            NexusRAG Engine
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed mb-6">
            A high-performance RAG ecosystem uniting dense vector retrieval, multi-hop knowledge graph traversal (LightRAG), and cross-encoder reranking. Grounded with strict citations and vision-LLM table/image intelligence.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <Button onClick={() => setShowNewWorkspace(true)} size="lg" className="shadow-lg shadow-primary/25">
              <Plus className="w-4 h-4 mr-2" />
              New Knowledge Base
            </Button>
            <a href="#workspaces" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group">
              View Workspaces 
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Real-time Dashboard Statistics */}
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-6">
        <h2 className="text-xl font-bold tracking-tight mb-2">Real-time Platform Analytics</h2>
        <p className="text-xs text-muted-foreground mb-8">System metrics computed dynamically from your database stores.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="bg-card/40 border-border/60 hover:border-primary/20 hover:bg-card/60 transition-all duration-300">
            <CardContent className="p-4 flex flex-col justify-between h-24">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-wider">Documents</span>
                <FileText className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-2xl font-bold">{dashboardStats?.num_docs ?? 0}</span>
                <span className="text-[9px] text-muted-foreground block mt-0.5">Active files</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/20 hover:bg-card/60 transition-all duration-300">
            <CardContent className="p-4 flex flex-col justify-between h-24">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-wider">Workspaces</span>
                <Database className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-2xl font-bold">{dashboardStats?.num_kbs ?? 0}</span>
                <span className="text-[9px] text-muted-foreground block mt-0.5">Isolated databases</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/20 hover:bg-card/60 transition-all duration-300">
            <CardContent className="p-4 flex flex-col justify-between h-24">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-wider">Chunks</span>
                <Layers className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-2xl font-bold">{dashboardStats?.num_chunks ?? 0}</span>
                <span className="text-[9px] text-muted-foreground block mt-0.5">Parsed nodes</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/20 hover:bg-card/60 transition-all duration-300">
            <CardContent className="p-4 flex flex-col justify-between h-24">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-wider">AI Queries</span>
                <MessageSquare className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-2xl font-bold">{dashboardStats?.num_messages ?? 0}</span>
                <span className="text-[9px] text-muted-foreground block mt-0.5">User chats</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/20 hover:bg-card/60 transition-all duration-300">
            <CardContent className="p-4 flex flex-col justify-between h-24">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-wider">Users</span>
                <Users className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-2xl font-bold">{dashboardStats?.num_users ?? 0}</span>
                <span className="text-[9px] text-muted-foreground block mt-0.5">Credentials</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/20 hover:bg-card/60 transition-all duration-300">
            <CardContent className="p-4 flex flex-col justify-between h-24">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-[10px] font-semibold uppercase tracking-wider">Storage</span>
                <HardDrive className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-base font-bold truncate block">{formatBytes(dashboardStats?.storage_bytes ?? 0)}</span>
                <span className="text-[9px] text-muted-foreground block mt-0.5">Allocated disk</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* About Section / Capabilities Grid */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Core Architecture</h2>
          <p className="text-sm text-muted-foreground">What powers your hybrid search, indexing, and retrieval pipeline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <Card className="bg-card/40 border-border/60 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
            <CardContent className="pt-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Network className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">Hybrid Vector & Graph Search</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Parallel search combines ChromaDB dense vector indexing (BAAI/bge-m3) with structured entity & relationship graph traversal (LightRAG) for broad thematic and precise multi-hop queries.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
            <CardContent className="pt-6">
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center mb-4 text-accent group-hover:scale-110 transition-transform">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">Visual Document Intelligence</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Automated extraction of embedded tables (as structured markdown) and images. Vision models generate rich semantic captions, making visual components natively vector-searchable.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
            <CardContent className="pt-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500 group-hover:scale-110 transition-transform">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">Cross-Encoder Reranking</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Retrieved chunks undergo joint-scoring via BAAI/bge-reranker-v2-m3. Highly accurate contextual grading filters out low-scoring noise and safeguards against LLM hallucinations.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/40 border-border/60 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group">
            <CardContent className="pt-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 text-purple-500 group-hover:scale-110 transition-transform">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">Multi-Model Agentic Chat</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Semi-agentic loops powered by Gemini (thinking budget & levels) or local Ollama (native tool calling) provide real-time streaming answers grounded in strict, clickable 4-char citation cards.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Workspaces List Section */}
        <div id="workspaces" className="scroll-mt-6 border-t border-border/40 pt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-1">Your Workspaces</h2>
              {workspaces && workspaces.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  Manage and query across {workspaces.length} active knowledge base{workspaces.length !== 1 ? "s" : ""}.
                </p>
              )}
            </div>
            <Button onClick={() => setShowNewWorkspace(true)} variant="outline" size="sm" className="self-start sm:self-center">
              <Plus className="w-4 h-4 mr-1.5" />
              New Workspace
            </Button>
          </div>

          {/* Workspaces Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse bg-card/40 border-border/60">
                  <CardContent className="pt-6 pb-5">
                    <div className="h-5 bg-muted rounded w-3/4 mb-3" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !workspaces || workspaces.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-border/60 rounded-2xl bg-card/10">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                <Database className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold mb-1">Create your first knowledge base</h3>
              <p className="text-muted-foreground text-sm text-center max-w-sm mb-6">
                Workspaces house your documents, index vectors, and store the knowledge graph. Start by creating one.
              </p>
              <Button onClick={() => setShowNewWorkspace(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Workspace
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workspaces.map((ws: KnowledgeBase) => (
                <Card
                  key={ws.id}
                  className="group cursor-pointer transition-all duration-300 border-border/60 hover:border-primary/30 hover:bg-card/60 hover:shadow-lg hover:shadow-primary/5 relative overflow-hidden"
                  onClick={() => navigate(`/knowledge-bases/${ws.id}`)}
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardContent className="pt-6 pb-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                          <Database className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">{ws.name}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            ID: #{ws.id}
                          </p>
                        </div>
                      </div>
                      <div className="relative flex-shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenu(openMenu === ws.id ? null : ws.id);
                          }}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        {openMenu === ws.id && (
                          <div className="absolute right-0 top-9 z-20 bg-card border rounded-lg shadow-xl py-1 w-32 animate-in fade-in slide-in-from-top-1 duration-150">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirm(ws.id);
                                setOpenMenu(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors text-left"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3 border-t border-border/40 pt-4">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5" />
                          {ws.document_count} document{ws.document_count !== 1 ? "s" : ""}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 font-medium text-[10px]">
                          {ws.indexed_count} indexed
                        </span>
                      </div>
                      {ws.updated_at && (
                        <div className="text-[10px] text-muted-foreground/80 flex items-center gap-1">
                          <span>Updated:</span>
                          <span className="font-medium text-muted-foreground">{formatDate(ws.updated_at)}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Add New Workspace Quick Card */}
              <Card
                className="group border-dashed border-border/80 hover:border-primary/50 bg-transparent hover:bg-card/20 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center p-6 text-center h-[178px]"
                onClick={() => setShowNewWorkspace(true)}
              >
                <div className="w-10 h-10 rounded-full border border-dashed border-border group-hover:border-primary/50 text-muted-foreground group-hover:text-primary flex items-center justify-center mb-3 transition-colors">
                  <Plus className="w-5 h-5" />
                </div>
                <h4 className="font-medium text-sm text-muted-foreground group-hover:text-primary transition-colors">Add New Workspace</h4>
                <p className="text-xs text-muted-foreground/60 max-w-[200px] mt-1">
                  Create another isolated database instance.
                </p>
              </Card>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        {dashboardStats?.recent_activity && dashboardStats.recent_activity.length > 0 && (
          <div className="mt-16 border-t border-border/40 pt-12">
            <h2 className="text-xl font-bold tracking-tight mb-2 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Recent System Activity
            </h2>
            <p className="text-xs text-muted-foreground mb-6">Latest files processed across all workspace clusters.</p>
            <div className="rounded-xl border border-border/60 bg-card/10 overflow-hidden">
              <div className="divide-y divide-border/60">
                {dashboardStats.recent_activity.map((activity) => (
                  <div key={activity.id} className="p-4 flex items-center justify-between text-xs hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <FileCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground block">{activity.filename}</span>
                        <span className="text-[10px] text-muted-foreground">{formatBytes(activity.file_size)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${
                        activity.status === "indexed" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                      }`}>
                        {activity.status}
                      </span>
                      <span className="text-[10px] text-muted-foreground/60">
                        {formatDate(activity.created_at)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={deleteConfirm !== null}
        onConfirm={() => deleteConfirm !== null && handleDeleteWorkspace(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        title="Delete Knowledge Base"
        message="Are you sure? All documents, indexed data, and knowledge graph data will be permanently removed."
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
}

