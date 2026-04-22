import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface CreateAlbumDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { name: string; species: string; description: string }) => Promise<number | null>;
}

export function CreateAlbumDialog({ open, onClose, onCreate }: CreateAlbumDialogProps) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!name.trim()) {
      toast.error("植物の名前を入力してください。");
      return;
    }
    
    if (!species.trim()) {
      toast.error("品種を入力してください。");
      return;
    }
    
    setSubmitting(true);
    try {
      await onCreate({ name, species, description });
      setName("");
      setSpecies("");
      setDescription("");
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="rounded-2xl max-w-md">
        <DialogHeader>
          <DialogTitle>新しいアルバムを作成</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">植物の名前</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="rounded-xl h-11"
            />
          </div>
          <div>
            <Label htmlFor="species">品種</Label>
            <Input
              id="species"
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>
          <div>
            <Label htmlFor="description">説明</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-xl h-11"
            >
              キャンセル
            </Button>
            <Button
              type="submit"
              disabled={submitting || !name.trim() || !species.trim()}
              className="flex-1 rounded-xl h-11 bg-emerald-500 hover:bg-emerald-600 text-white disabled:opacity-50"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "作成"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
