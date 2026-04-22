/**
 * CameraCapture — カメラキャプチャページ
 * 
 * 現在、メンテナンス中です
 */
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function CameraCapture() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          カメラ撮影機能
        </h1>
        <p className="text-muted-foreground mb-8">
          現在、カメラ撮影機能はメンテナンス中です。
          <br />
          近日中に復旧予定です。
        </p>
        <Link href="/albums">
          <Button className="gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white">
            <ArrowLeft className="w-4 h-4" />
            アルバムに戻る
          </Button>
        </Link>
      </div>
    </div>
  );
}
