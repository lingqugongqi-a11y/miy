/**
 * Timelapse Slideshow — タイムラプススライドショー
 */
import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { useAlbums } from "@/hooks/useAlbums";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Pause, ChevronLeft, ChevronRight, Download, Loader2, Share2 } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { generateVideoFromPhotos, downloadBlob } from "@/lib/videoGenerator";

export default function Timelapse() {
  const params = useParams<{ id: string }>();
  const albumId = params.id ? parseInt(params.id, 10) : null;
  const { user } = useAuth();
  const { albums } = useAlbums();
  const currentAlbum = albums.find((a) => a.id === albumId) || null;
  
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // 1 = 1s per photo
  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch photos for this album
  const { data: photos = [] } = trpc.timelapse.photos.useQuery(
    { albumId: albumId || 0 },
    { enabled: !!albumId && !!user }
  );

  // Auto-advance when playing
  useEffect(() => {
    if (!isPlaying || photos.length === 0) return;

    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
    }, speed * 1000);

    return () => clearInterval(interval);
  }, [isPlaying, photos.length, speed]);

  if (!albumId || !user) {
    return <div className="min-h-screen bg-background flex items-center justify-center">読み込み中...</div>;
  }

  const currentPhoto = photos[currentPhotoIndex];

  const handleShareTimelapse = () => {
    const shareText = `${currentAlbum?.name}のタイムラプスを見てください! #MyPlantsRecord`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
      navigator.share({
        title: `${currentAlbum?.name}のタイムラプス`,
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

  const handleDownloadVideo = async () => {
    if (photos.length === 0) {
      toast.error("写真がありません");
      return;
    }

    setIsGenerating(true);
    try {
      toast.loading("動画を生成中...");
      const photoUrls = photos.map((p) => p.url);
      const videoBlob = await generateVideoFromPhotos({
        photos: photoUrls,
        fps: 2,
        duration: speed,
      });

      const filename = `timelapse-${currentAlbum?.name || "album"}-${Date.now()}.gif`;
      downloadBlob(videoBlob, filename);
      toast.success("動画をダウンロードしました");
    } catch (error) {
      console.error("Failed to generate video:", error);
      toast.error("動画生成に失敗しました");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16">
          <Link href={`/albums/${albumId}`}>
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold text-foreground">スライドショー</h1>
          <div className="flex gap-2">
            <Button
              onClick={handleShareTimelapse}
              size="icon"
              className="rounded-xl bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleDownloadVideo}
              disabled={isGenerating || photos.length === 0}
              size="icon"
              className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        {photos.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-12">
            <p className="text-muted-foreground">このアルバムに写真がありません。</p>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            {/* Photo Display */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted mb-6">
              {currentPhoto && (
                <img
                  src={currentPhoto.url}
                  alt={`Photo ${currentPhotoIndex + 1}`}
                  className="w-full h-full object-contain"
                />
              )}
              
              {/* Photo Counter */}
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentPhotoIndex + 1} / {photos.length}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                className="rounded-xl"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <Button
                onClick={() => setIsPlaying(!isPlaying)}
                className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white gap-2"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    一時停止
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    再生
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPhotoIndex((prev) => (prev + 1) % photos.length)}
                className="rounded-xl"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Speed Control */}
            <div className="flex items-center justify-center gap-4">
              <label className="text-sm text-muted-foreground">速度:</label>
              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              >
                <option value={0.5}>0.5秒/枚</option>
                <option value={1}>1秒/枚</option>
                <option value={2}>2秒/枚</option>
                <option value={3}>3秒/枚</option>
              </select>
            </div>

            {/* Photo Info */}
            {currentPhoto && (
              <div className="mt-6 p-4 rounded-xl bg-card border border-border/50">
                {currentPhoto.capturedAt && (
                  <p className="text-sm text-muted-foreground mb-2">
                    撮影日時: {new Date(currentPhoto.capturedAt).toLocaleString("ja-JP")}
                  </p>
                )}
                {currentPhoto.memo && (
                  <p className="text-sm text-foreground">メモ: {currentPhoto.memo}</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
