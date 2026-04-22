import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export interface Photo {
  id: number;
  albumId: number;
  userId: number;
  url: string;
  publicId: string;
  memo: string | null;
  capturedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export function usePhotos(albumId: number | null) {
  const utils = trpc.useUtils();
  const { data: photos = [], isLoading: loading } = trpc.photos.list.useQuery(
    { albumId: albumId || 0 },
    { enabled: albumId !== null }
  );

  const createPhoto = trpc.photos.create.useMutation({
    onSuccess: () => {
      if (albumId) {
        utils.photos.list.invalidate({ albumId });
      }
      toast.success("写真を追加しました。");
    },
    onError: (error) => {
      console.error("Create photo error:", error);
      toast.error("写真の追加に失敗しました。");
    },
  });

  const updatePhoto = trpc.photos.update.useMutation({
    onSuccess: () => {
      if (albumId) {
        utils.photos.list.invalidate({ albumId });
      }
      toast.success("写真を更新しました。");
    },
    onError: (error) => {
      console.error("Update photo error:", error);
      toast.error("写真の更新に失敗しました。");
    },
  });

  const deletePhoto = trpc.photos.delete.useMutation({
    onSuccess: () => {
      if (albumId) {
        utils.photos.list.invalidate({ albumId });
      }
    },
    onError: (error) => {
      console.error("Delete photo error:", error);
      toast.error("写真の削除に失敗しました。");
    },
  });

  const handleAddPhoto = async (data: {
    url: string;
    publicId: string;
    memo?: string;
    capturedAt?: Date;
  }) => {
    try {
      if (!albumId) return null;
      const result = await createPhoto.mutateAsync({
        albumId,
        url: data.url,
        publicId: data.publicId,
        memo: data.memo || undefined,
        capturedAt: data.capturedAt || undefined,
      });
      return result.id;
    } catch {
      return null;
    }
  };

  const handleUpdatePhoto = async (photoId: number, data: { memo?: string; capturedAt?: Date }) => {
    try {
      await updatePhoto.mutateAsync({ id: photoId, ...data });
    } catch {
      // Error handled by mutation
    }
  };

  const handleDeletePhoto = async (photoId: number | string) => {
    try {
      const numericId = typeof photoId === 'number' ? photoId : parseInt(photoId, 10);
      const photo = photos.find(p => p.id === numericId);

      await deletePhoto.mutateAsync({ id: numericId });

      // Show undo toast
      if (photo) {
        toast(`写真を削除しました`, {
          description: "元に戻すことができます",
          action: {
            label: "元に戻す",
            onClick: async () => {
              try {
                await createPhoto.mutateAsync({
                  albumId: photo.albumId,
                  url: photo.url,
                  publicId: photo.publicId,
                  memo: photo.memo || undefined,
                  capturedAt: photo.capturedAt || undefined,
                });
                toast.success("写真を復元しました。");
              } catch {
                toast.error("写真の復元に失敗しました。");
              }
            },
          },
          duration: 8000,
        });
      }
    } catch {
      // Error handled by mutation
    }
  };

  return {
    photos,
    loading,
    addPhoto: handleAddPhoto,
    updatePhoto: handleUpdatePhoto,
    deletePhoto: handleDeletePhoto,
  };
}
