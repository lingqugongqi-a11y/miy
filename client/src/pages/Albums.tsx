/**
 * Albums Page — アルバム一覧画面
 * Design: Crystal Window
 * IMPORTANT: すべてのフック呼び出しは早期returnの前に配置すること。
 */
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useAlbums, type Album } from "@/hooks/useAlbums";
import { usePhotos } from "@/hooks/usePhotos";
import { CreateAlbumDialog } from "@/components/CreateAlbumDialog";
import { EditAlbumDialog } from "@/components/EditAlbumDialog";
import { CoverPickerDialog } from "@/components/CoverPickerDialog";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Leaf, Plus, LogOut, Sun, Moon, User, Camera, Trash2, Loader2, BookOpen, Pencil, ImageIcon, KeyRound, ChevronDown, Search, X, Share2,
} from "lucide-react";
import { buildThumbnailUrl } from "@/lib/cloudinary";
import AdSlot from "@/components/AdSlot";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const HERO_BG_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/hK5fzzRtgjmHwqFVqo1nhe/sandbox/egcJ8jvjJoI4m3lKZp4u6s-img-1_1771857709000_na1fn_aGF3b3J0aGlhLWhlcm8tYmc.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaEs1Znp6UnRnam1Id3FGVnFvMW5oZS9zYW5kYm94L2VnY0o4anZqSm9JNG0zbEtacDR1NnMtaW1nLTFfMTc3MTg1NzcwOTAwMF9uYTFmbl9hR0YzYjNKMGFHbGhMV2hsY204dFltYy5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rEK9q0CayNVtidwz2Haicw0yQHR351-y1~xp4Kh~kZ8Da~1858oW4GqQbcEmqUUyjQhRtJ5REwfo29qwlAVtrVOjTenKinc1FLOBNYz~yNF9z754hR2wO4rRRxt6PneZtO4Um4BRW8uQvmGLxfUSajVRCKQb0clk~Rp9OQYlCx-nQ-LP4Ifhjk9LCS37Z3h2nJN0TGJVRwhWFRUXAkFsxlIH24mt47vhdf2-jpLaXHQxuFlYEumLHRs2DEc9GCFAW5Lk6hOARSIzIjUKc2LC8l0GJ-5jHfgnu~0buMXen1nlodf030bG223D~7~48EE2TpiMP1HFnwpzOLDW~qXt3A__";

const EMPTY_STATE_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/hK5fzzRtgjmHwqFVqo1nhe/sandbox/egcJ8jvjJoI4m3lKZp4u6s-img-3_1771857713000_na1fn_aGF3b3J0aGlhLWVtcHR5LXN0YXRl.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaEs1Znp6UnRnam1Id3FGVnFvMW5oZS9zYW5kYm94L2VnY0o4anZqSm9JNG0zbEtacDR1NnMtaW1nLTNfMTc3MTg1NzcxMzAwMF9uYTFmbl9hR0YzYjNKMGFHbGhMV1Z0Y0hSNUxYTjBZWFJsLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=a~FEbQ~7aVhgaZkYFXwmsGo60tnwow4Y8vhVvtBA~Kvjvv8XgYNBo2LZZ5bK94y6eXajSk5kHEBGD~gGC7i-QEiRwmbJf7NiQhYP1D3umgNrQ4FPp7MZTIiycAdaKSHU3iGVLwA6Hs1lUNxHmmAoALP3zqPQ~UXwaYt8A-Vsz9JL4wQXKlUZuacIQ9MNzyKwcSZ41IdRKCL7z0VfL0ABF5tAhgyjrRgOcYSfJo8ZitS56-Ug1R27Y-1KVPYsI29KVzmMdz-qEUlUPeCr7TBKgo5cUBy7zAepo-oPmyAXE9aDQjj2WQaOXv1JwwqvQYDcZIPwclncF0emWrWe5NRdgQ__";

export default function Albums() {
  // ── ALL HOOKS BEFORE EARLY RETURNS ──
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { albums, loading: albumsLoading, createAlbum, updateAlbum, deleteAlbum } = useAlbums();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingAlbum, setEditingAlbum] = useState<Album | null>(null);
  const [coverPickerAlbum, setCoverPickerAlbum] = useState<Album | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: number; name: string } | null>(null);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter albums based on search query
  const filteredAlbums = albums.filter((album) =>
    album.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (album.species && album.species.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (album.description && album.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Load photos for the album whose cover is being picked
  const { photos: coverPhotos } = usePhotos(coverPickerAlbum?.id || null);

  const displayName = user?.name || user?.email?.split("@")[0] || "ゲスト";

  const handleDelete = (albumId: number, albumName: string) => {
    setDeleteTarget({ id: albumId, name: albumName });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeletingId(deleteTarget.id);
    await deleteAlbum(deleteTarget.id.toString());
    setDeletingId(null);
    setDeleteTarget(null);
  };

  const handleEditSave = async (data: { name: string; species: string; description: string }) => {
    if (!editingAlbum) return;
    await updateAlbum(editingAlbum.id, data);
  };

  const handleShareAlbum = (album: Album) => {
    const shareText = `${album.name}(${album.species})の成長記録を見てください! #MyPlantsRecord`;
    const shareUrl = window.location.origin + `/albums/${album.id}`;
    
    if (navigator.share) {
      navigator.share({
        title: album.name,
        text: shareText,
        url: shareUrl,
      }).catch((err) => console.log('Share cancelled:', err));
    } else {
      const fullText = `${shareText}\n${shareUrl}`;
      navigator.clipboard.writeText(fullText).then(() => {
        toast.success('シェア情報をコピーしました');
      }).catch(() => {
        toast.error('コピーに失敗しました');
      });
    }
  };

  const handleCoverSelect = async (photo: any) => {
    if (!coverPickerAlbum) return;
    await updateAlbum(coverPickerAlbum.id, {
      name: coverPickerAlbum.name,
      species: coverPickerAlbum.species || "",
      description: coverPickerAlbum.description || "",
      coverUrl: photo.url,
      coverPublicId: photo.publicId,
    });
    toast.success("表紙を変更しました");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/10">
              <Leaf className="w-5 h-5 text-emerald-500" />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-foreground" style={{ fontFamily: "'DM Serif Display', serif" }}>
              My Plants Record
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-xl text-muted-foreground hover:text-foreground">
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="rounded-xl text-muted-foreground hover:text-foreground gap-2 px-3">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm">{displayName}</span>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 rounded-xl">
                  <div className="px-3 py-2 sm:hidden">
                    <p className="text-sm font-medium text-foreground">{displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator className="sm:hidden" />
                  <DropdownMenuItem onClick={() => setShowChangePassword(true)} className="gap-2 cursor-pointer">
                    <KeyRound className="w-4 h-4" />
                    パスワード変更
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut} className="gap-2 cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="w-4 h-4" />
                    ログアウト
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HERO_BG_URL})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="relative container py-12 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-medium text-emerald-500 mb-2 tracking-wider uppercase">Growth Album</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3" style={{ fontFamily: "'DM Serif Display', serif" }}>
              あなたの植物
            </h2>
            <p className="text-muted-foreground max-w-md">一株ごとの成長を、美しいアルバムとして記録しましょう。</p>
          </motion.div>
        </div>
      </section>

      {/* ── Albums Grid ── */}
      <section className="container py-8 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-semibold text-foreground">マイアルバム</h3>
          <Button onClick={() => setShowCreateDialog(true)} className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
            <Plus className="w-4 h-4" />
            新しいアルバム
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="アルバム名や品種で検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 rounded-xl border-border/50 bg-card/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {albumsLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
          </div>
        ) : filteredAlbums.length === 0 && searchQuery ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col items-center justify-center py-16">
            <Search className="w-12 h-12 text-muted-foreground/50 mb-4" />
            <h4 className="text-xl font-semibold text-foreground mb-2">検索結果がありません</h4>
            <p className="text-muted-foreground text-center max-w-sm mb-6">
              「{searchQuery}」に一致するアルバムが見つかりませんでした。
            </p>
            <Button onClick={() => setSearchQuery("")} variant="outline" className="rounded-xl">
              検索をクリア
            </Button>
          </motion.div>
        ) : albums.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col items-center justify-center py-16">
            <motion.div className="relative w-64 h-80 rounded-2xl overflow-hidden mb-8 shadow-xl" whileHover={{ scale: 1.02 }}>
              <img src={EMPTY_STATE_URL} alt="空のアルバム" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white/80 text-sm font-medium">最初の一冊を作りましょう</p>
              </div>
              <div className="absolute inset-3 rounded-xl border-2 border-dashed border-white/20" />
            </motion.div>
            <h4 className="text-xl font-semibold text-foreground mb-2">まだアルバムがありません</h4>
            <p className="text-muted-foreground text-center max-w-sm mb-6">
              「新しいアルバム」ボタンから、あなたの植物の成長記録を始めましょう。
            </p>
            <Button onClick={() => setShowCreateDialog(true)} variant="outline" className="rounded-xl gap-2 border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400">
              <Camera className="w-4 h-4" />
              最初のアルバムを作成
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAlbums.map((album, i) => (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card hover:border-emerald-500/30 hover:shadow-lg transition-all duration-300"
              >
                <Link to={`/albums/${album.id}`}>
                  <div className="relative aspect-[4/3] overflow-hidden cursor-pointer">
                    {album.coverUrl ? (
                      <img
                        src={album.coverPublicId ? buildThumbnailUrl(album.coverPublicId, 600) : album.coverUrl}
                        alt={album.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-50 dark:from-emerald-900/20 dark:to-emerald-800/10 flex items-center justify-center">
                        <BookOpen className="w-12 h-12 text-emerald-300 dark:text-emerald-700" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h4 className="text-white font-semibold text-lg truncate">{album.name}</h4>
                      {album.species && <p className="text-white/70 text-sm truncate italic">{album.species}</p>}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white text-xs font-medium">
                      {album.photoCount} 枚
                    </div>
                  </div>
                </Link>
                {/* Action buttons (top-left) */}
                <div className="absolute top-3 left-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                  <button
                    onClick={(e) => { e.stopPropagation(); e.preventDefault(); setCoverPickerAlbum(album); }}
                    className="p-2 rounded-full bg-black/30 backdrop-blur-sm text-white/70 hover:text-emerald-400 hover:bg-black/50 transition-all"
                    title="表紙を選択"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); e.preventDefault(); setEditingAlbum(album); }}
                    className="p-2 rounded-full bg-black/30 backdrop-blur-sm text-white/70 hover:text-amber-400 hover:bg-black/50 transition-all"
                    title="アルバムを編集"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); e.preventDefault(); handleShareAlbum(album); }}
                    className="p-2 rounded-full bg-black/30 backdrop-blur-sm text-white/70 hover:text-blue-400 hover:bg-black/50 transition-all"
                    title="アルバムをシェア"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); e.preventDefault(); handleDelete(album.id, album.name); }}
                    className="p-2 rounded-full bg-black/30 backdrop-blur-sm text-white/70 hover:text-red-400 hover:bg-black/50 transition-all"
                    title="アルバムを削除"
                  >
                    {deletingId === album.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </motion.div>
            ))}
            {/* New album card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: albums.length * 0.05 }}
              onClick={() => setShowCreateDialog(true)}
              className="rounded-2xl border-2 border-dashed border-border/50 hover:border-emerald-500/40 bg-card/50 flex flex-col items-center justify-center aspect-[4/3] cursor-pointer transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-3 group-hover:bg-emerald-500/20 transition-colors">
                <Plus className="w-7 h-7 text-emerald-500" />
              </div>
              <p className="text-sm font-medium text-muted-foreground group-hover:text-emerald-500 transition-colors">新しいアルバムを追加</p>
            </motion.div>
          </div>
        )}
      </section>

      {/* Ad slot before footer */}
      <section className="container py-4">
        <AdSlot format="horizontal" />
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-4">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">My Plants Record</p>
            <nav className="flex items-center gap-4">
              <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                このサイトについて
              </Link>
              <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                プライバシーポリシー
              </Link>
              <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                利用規約
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Create Album Dialog */}
      <CreateAlbumDialog open={showCreateDialog} onClose={() => setShowCreateDialog(false)} onCreate={createAlbum} />

      {/* Edit Album Dialog */}
      {editingAlbum && (
        <EditAlbumDialog
          open={editingAlbum !== null}
          onClose={() => setEditingAlbum(null)}
          onSave={handleEditSave}
          album={editingAlbum}
        />
      )}

      {/* Cover Picker Dialog */}
      {coverPickerAlbum && (
        <CoverPickerDialog
          open={coverPickerAlbum !== null}
          onClose={() => setCoverPickerAlbum(null)}
          onSelect={handleCoverSelect}
          photos={coverPhotos}
          currentCoverUrl={""}
          albumName={coverPickerAlbum.name}
        />
      )}

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}
        title="アルバムを削除"
        description={`「${deleteTarget?.name || ""}」を削除しますか？この操作は取り消せません。`}
        confirmLabel="削除する"
        cancelLabel="キャンセル"
        onConfirm={confirmDelete}
        variant="destructive"
      />


    </div>
  );
}
