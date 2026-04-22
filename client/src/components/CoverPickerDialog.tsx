/**
 * CoverPickerDialog — アルバムの表紙を写真から選択するダイアログ
 * Design: Crystal Window
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, Check, ImageIcon, Loader2 } from "lucide-react";
import { buildThumbnailUrl } from "@/lib/cloudinary";

interface Photo {
  id: number;
  url: string;
  publicId: string;
  albumId: number;
  userId: number;
  memo: string | null;
  capturedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

interface CoverPickerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelect: (photo: Photo) => Promise<void>;
  photos: Photo[];
  currentCoverUrl: string;
  albumName: string;
}

export function CoverPickerDialog({
  open,
  onClose,
  onSelect,
  photos,
  currentCoverUrl,
  albumName,
}: CoverPickerDialogProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [saving, setSaving] = useState(false);

  const handleConfirm = async () => {
    if (!selectedPhoto) return;
    setSaving(true);
    await onSelect(selectedPhoto);
    setSaving(false);
    onClose();
  };

  const handleClose = () => {
    setSelectedPhoto(null);
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

        {/* Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-lg max-h-[80vh] bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div>
              <h3 className="text-lg font-semibold text-foreground" style={{ fontFamily: "'DM Serif Display', serif" }}>
                表紙を選択
              </h3>
              <p className="text-sm text-muted-foreground mt-0.5">
                「{albumName}」の表紙にする写真を選んでください
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Photo Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            {photos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <ImageIcon className="w-12 h-12 text-muted-foreground/30 mb-3" />
                <p className="text-muted-foreground text-sm">写真がありません</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {photos.map((photo) => {
                  const isCurrentCover = photo.url === currentCoverUrl;
                  const isSelected = selectedPhoto?.id === photo.id;

                  return (
                    <motion.button
                      key={photo.id}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedPhoto(photo)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                        isSelected
                          ? "border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg"
                          : isCurrentCover
                          ? "border-amber-400/50"
                          : "border-transparent hover:border-border"
                      }`}
                    >
                      <img
                        src={photo.publicId ? buildThumbnailUrl(photo.publicId, 300) : photo.thumbnailUrl || photo.url}
                        alt={photo.note || photo.takenAt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />

                      {/* Current cover badge */}
                      {isCurrentCover && !isSelected && (
                        <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-amber-500/90 text-white text-[10px] font-medium">
                          現在の表紙
                        </div>
                      )}

                      {/* Selected checkmark */}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center"
                        >
                          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg">
                            <Check className="w-5 h-5 text-white" />
                          </div>
                        </motion.div>
                      )}

                      {/* Date label */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-1.5">
                        <p className="text-white text-[10px] truncate">{photo.takenAt}</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-4 border-t border-border/50 bg-muted/30">
            <p className="text-xs text-muted-foreground">
              {selectedPhoto
                ? `${selectedPhoto.takenAt} の写真を選択中`
                : "写真をタップして選択"}
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClose}
                className="rounded-xl text-muted-foreground"
              >
                キャンセル
              </Button>
              <Button
                size="sm"
                onClick={handleConfirm}
                disabled={!selectedPhoto || saving}
                className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white gap-1.5"
              >
                {saving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Check className="w-3.5 h-3.5" />
                )}
                表紙に設定
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
