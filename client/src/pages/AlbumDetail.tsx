/**
 * AlbumDetail — アルバム詳細ページ
 * 
 * 写真アップロード・削除・メタデータ表示機能を実装
 */
import { useState, useRef } from "react";
import { useParams, Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { usePhotos } from "@/hooks/usePhotos";
import { useAlbums } from "@/hooks/useAlbums";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, Trash2, Loader2, Play, X } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { ConfirmDialog } from "@/components/ConfirmDialog";

export default function AlbumDetail() {
  const params = useParams<{ id: string }>();
  const albumId = params.id ? parseInt(params.id, 10) : null;
  const { user } = useAuth();
  const { albums } = useAlbums();
  const { photos, loading, deletePhoto } = usePhotos(albumId);
  const currentAlbum = albums.find((a) => a.id === albumId) || null;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<any | null>(null);
  const uploadMutation = trpc.photos.create.useMutation();

  if (!albumId || !user) {
    return <div className="min-h-screen bg-background flex items-center justify-center">読み込み中...</div>;
  }

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      for (const file of Array.from(files)) {
        try {
          // Cloudinary にアップロード
          const formData = new FormData();
          formData.append("file", file);
          formData.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "");

          const cloudinaryResponse = await fetch(
            `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
              method: "POST",
              body: formData,
            }
          );

          if (!cloudinaryResponse.ok) {
            throw new Error(`Cloudinary upload failed: ${cloudinaryResponse.statusText}`);
          }

          const cloudinaryData = await cloudinaryResponse.json();
          const publicId = cloudinaryData.public_id;
          const url = cloudinaryData.secure_url;

          // データベースに保存
          await uploadMutation.mutateAsync({
            albumId: albumId || 0,
            url,
            publicId,
            memo: "",
            capturedAt: new Date(),
          });

          toast.success("写真をアップロードしました");
        } catch (error) {
          console.error("Upload failed:", error);
          toast.error("アップロードに失敗しました");
        }
      }
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDeletePhoto = async () => {
    if (deleteTarget === null) return;
    try {
      await deletePhoto(deleteTarget);
      toast.success("写真を削除しました");
      setDeleteTarget(null);
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("削除に失敗しました");
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "撮影日時不明";
    return new Date(date).toLocaleString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16">
          <Link href="/albums">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold text-foreground">{currentAlbum?.name || "アルバム"}</h1>
          <Link href={`/albums/${albumId}/timelapse`}>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-xl"
              disabled={!photos || photos.length === 0}
            >
              <Play className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="container py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">写真がまだありません</p>
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
            >
              {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              写真を追加
            </Button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
              >
                {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                写真を追加
              </Button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {photos.map((photo) => (
                <div 
                  key={photo.id} 
                  className="relative group rounded-lg overflow-hidden bg-muted cursor-pointer"
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <img
                    src={photo.url}
                    alt="写真"
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button
                      variant="destructive"
                      size="icon"
                      className="rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget(photo.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* AdSense広告スロット */}
            {import.meta.env.VITE_ADSENSE_SLOT_ID && (
              <div className="mt-12 py-8 border-t border-border/50">
                <div className="text-center text-sm text-muted-foreground mb-4">広告</div>
                <div 
                  id="adsbygoogle"
                  className="adsbygoogle"
                  data-ad-client={import.meta.env.VITE_ADSENSE_CLIENT_ID}
                  data-ad-slot={import.meta.env.VITE_ADSENSE_SLOT_ID}
                  data-ad-format="auto"
                  data-full-width-responsive="true"
                />
              </div>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
          disabled={isUploading}
        />

        {/* Photo Detail Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="flex items-center justify-between p-4 border-b border-border/50">
                <h2 className="text-lg font-semibold text-foreground">写真詳細</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedPhoto(null)}
                  className="rounded-xl"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-6">
                <img
                  src={selectedPhoto.url}
                  alt="写真"
                  className="w-full rounded-lg mb-6"
                />
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">撮影日時</label>
                    <p className="text-foreground">{formatDate(selectedPhoto.capturedAt)}</p>
                  </div>
                  {selectedPhoto.memo && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">メモ</label>
                      <p className="text-foreground">{selectedPhoto.memo}</p>
                    </div>
                  )}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">アップロード日時</label>
                    <p className="text-foreground">{formatDate(selectedPhoto.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirm Dialog */}
        <ConfirmDialog
          open={deleteTarget !== null}
          onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}
          title="写真を削除"
          description="この写真を削除しますか？この操作は取り消せません。"
          confirmLabel="削除する"
          cancelLabel="キャンセル"
          onConfirm={handleDeletePhoto}
          variant="destructive"
        />
      </div>
    </div>
  );
}
