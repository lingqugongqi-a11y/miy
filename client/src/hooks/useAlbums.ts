import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export interface Album {
  id: number;
  userId: number;
  name: string;
  species: string;
  description: string | null;
  coverUrl: string | null;
  coverPublicId: string | null;
  photoCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAlbumData {
  name: string;
  species: string;
  description?: string;
}

export function useAlbums() {
  const utils = trpc.useUtils();
  const { data: albums = [], isLoading: loading } = trpc.albums.list.useQuery();

  const createAlbum = trpc.albums.create.useMutation({
    onSuccess: () => {
      utils.albums.list.invalidate();
      toast.success("アルバムを作成しました。");
    },
    onError: (error) => {
      console.error("Create album error:", error);
      toast.error("アルバムの作成に失敗しました。");
    },
  });

  const updateAlbum = trpc.albums.update.useMutation({
    onSuccess: () => {
      utils.albums.list.invalidate();
      toast.success("アルバムを更新しました。");
    },
    onError: (error) => {
      console.error("Update album error:", error);
      toast.error("アルバムの更新に失敗しました。");
    },
  });

  const deleteAlbum = trpc.albums.delete.useMutation({
    onSuccess: () => {
      utils.albums.list.invalidate();
    },
    onError: (error) => {
      console.error("Delete album error:", error);
      toast.error("アルバムの削除に失敗しました。");
    },
  });

  const handleCreateAlbum = async (data: CreateAlbumData) => {
    try {
      const result = await createAlbum.mutateAsync(data);
      return result?.id || null;
    } catch {
      return null;
    }
  };

  const handleUpdateAlbum = async (albumId: number, data: Partial<CreateAlbumData & { coverUrl: string; coverPublicId: string }>) => {
    try {
      await updateAlbum.mutateAsync({ id: albumId, ...data });
    } catch {
      // Error handled by mutation
    }
  };

  const handleDeleteAlbum = async (albumId: string | number) => {
    try {
      const numericId = typeof albumId === 'number' ? albumId : parseInt(albumId, 10);
      const album = albums.find(a => a.id === numericId);
      
      const result = await deleteAlbum.mutateAsync({ id: numericId });

      // Show undo toast
      if (album && result) {
        toast(`「${album.name}」を削除しました`, {
          description: "元に戻すことができます",
          action: {
            label: "元に戻す",
            onClick: async () => {
              try {
                await createAlbum.mutateAsync({
                  name: album.name,
                  species: album.species,
                  description: album.description || undefined,
                });
                toast.success(`「${album.name}」を復元しました。`);
              } catch {
                toast.error("アルバムの復元に失敗しました。");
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
    albums,
    loading,
    createAlbum: handleCreateAlbum,
    updateAlbum: handleUpdateAlbum,
    deleteAlbum: handleDeleteAlbum,
  };
}
