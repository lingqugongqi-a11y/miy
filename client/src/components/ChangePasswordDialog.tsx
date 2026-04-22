/**
 * ChangePasswordDialog — パスワード変更ダイアログ
 * 
 * Manus OAuth使用時は、パスワード管理はManus側で行われるため、
 * このダイアログは使用されません。
 * 互換性のため空のコンポーネントとして保持。
 */
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ChangePasswordDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ChangePasswordDialog({ open, onClose }: ChangePasswordDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="rounded-2xl max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg">パスワード管理</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-muted-foreground">
            パスワード管理はManus アカウント設定から行ってください。
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1 rounded-xl h-11"
          >
            閉じる
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
