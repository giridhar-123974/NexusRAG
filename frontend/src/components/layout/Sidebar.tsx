import { memo, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Database,
  ChevronLeft,
  ChevronRight,
  Archive,
  LogOut,
} from "lucide-react";
import { useWorkspaces } from "@/hooks/useWorkspaces";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar = memo(function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: workspaces } = useWorkspaces();

  const activeWorkspaces = useMemo(() => {
    return workspaces?.filter((ws) => !ws.archived) ?? [];
  }, [workspaces]);

  const archivedWorkspaces = useMemo(() => {
    return workspaces?.filter((ws) => ws.archived) ?? [];
  }, [workspaces]);

  const activeWorkspaceId = location.pathname.match(/\/knowledge-bases\/(\d+)/)?.[1];
  const isHome = location.pathname === "/";

  const handleLogout = () => {
    localStorage.removeItem("nexusrag_token");
    window.location.reload();
  };

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-card border-r border-border transition-all duration-200 flex-shrink-0",
        collapsed ? "w-14" : "w-60"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 h-12 border-b border-border flex-shrink-0">
        <Database className="w-6 h-6 text-primary flex-shrink-0" />
        {!collapsed && (
          <span className="font-bold text-primary text-base truncate">NexusRAG</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-shrink-0 px-2 pt-3 space-y-0.5">
        <button
          onClick={() => navigate("/")}
          className={cn(
            "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors",
            isHome && !activeWorkspaceId
              ? "bg-primary/10 text-primary font-medium"
              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
          )}
          title={collapsed ? "Knowledge Bases" : undefined}
        >
          <Database className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span className="truncate">Knowledge Bases</span>}
        </button>
      </nav>

      {/* Scrollable workspace list */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {!collapsed && activeWorkspaces.length > 0 && (
          <div className="mt-4 px-2">
            <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Workspaces
            </p>
            <div className="space-y-0.5">
              {activeWorkspaces.slice(0, 20).map((ws) => {
                const isActive = activeWorkspaceId === String(ws.id);
                return (
                  <button
                    key={ws.id}
                    onClick={() => navigate(`/knowledge-bases/${ws.id}`)}
                    className={cn(
                      "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary border-l-2 border-primary font-medium"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <Database className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{ws.name}</span>
                    <span className="ml-auto text-[10px] text-muted-foreground/60 tabular-nums">
                      {ws.document_count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {!collapsed && archivedWorkspaces.length > 0 && (
          <div className="mt-6 px-2">
            <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 flex items-center gap-1.5">
              <Archive className="w-3.5 h-3.5" />
              Archived
            </p>
            <div className="space-y-0.5">
              {archivedWorkspaces.map((ws) => {
                const isActive = activeWorkspaceId === String(ws.id);
                return (
                  <button
                    key={ws.id}
                    onClick={() => navigate(`/knowledge-bases/${ws.id}`)}
                    className={cn(
                      "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm opacity-60 hover:opacity-100 transition-opacity",
                      isActive
                        ? "bg-primary/10 text-primary border-l-2 border-primary font-medium"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <Database className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{ws.name}</span>
                    <span className="ml-auto text-[10px] text-muted-foreground/60 tabular-nums">
                      {ws.document_count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Collapsed indicators */}
        {collapsed && (
          <div className="mt-4 px-2 space-y-1">
            {activeWorkspaces.slice(0, 6).map((ws) => {
              const isActive = activeWorkspaceId === String(ws.id);
              return (
                <button
                  key={`ws-${ws.id}`}
                  onClick={() => navigate(`/knowledge-bases/${ws.id}`)}
                  className={cn(
                    "w-full flex items-center justify-center py-1.5 rounded-lg transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted/50"
                  )}
                  title={ws.name}
                >
                  <Database className="w-3.5 h-3.5" />
                </button>
              );
            })}
            
            {archivedWorkspaces.length > 0 && (
              <div className="pt-2 border-t border-border/50 space-y-1">
                {archivedWorkspaces.slice(0, 3).map((ws) => {
                  const isActive = activeWorkspaceId === String(ws.id);
                  return (
                    <button
                      key={`ws-arch-${ws.id}`}
                      onClick={() => navigate(`/knowledge-bases/${ws.id}`)}
                      className={cn(
                        "w-full flex items-center justify-center py-1.5 rounded-lg transition-colors opacity-50 hover:opacity-100",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted/50"
                      )}
                      title={`${ws.name} (Archived)`}
                    >
                      <Archive className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t border-border px-2 py-2 flex items-center justify-between gap-1">
        <ThemeToggle />
        {!collapsed && (
          <button
            onClick={handleLogout}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={onToggle}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>
    </aside>
  );
});
