import { memo } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "./button";

interface DuplicateConfirmDialogProps {
  open: boolean;
  filename: string;
  onReplace: () => void;
  onKeepBoth: () => void;
  onCancel: () => void;
}

export const DuplicateConfirmDialog = memo(function DuplicateConfirmDialog({
  open,
  filename,
  onReplace,
  onKeepBoth,
  onCancel,
}: DuplicateConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onCancel} />

      {/* Dialog */}
      <div
        role="alertdialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md mx-4 rounded-xl bg-card border border-border shadow-2xl p-6 animate-in zoom-in-95 fade-in duration-200"
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-amber-500/15">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold leading-tight text-foreground">Duplicate Document Detected</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              A document named <span className="font-semibold text-foreground">"{filename}"</span> already exists in this workspace. How would you like to resolve this?
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-border/50">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="outline" size="sm" onClick={onKeepBoth}>
            Keep Both
          </Button>
          <Button variant="default" size="sm" onClick={onReplace}>
            Replace Existing
          </Button>
        </div>
      </div>
    </div>
  );
});
