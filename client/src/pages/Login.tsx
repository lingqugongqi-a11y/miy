/**
 * Login — ログインページ
 * 
 * Manus OAuth認証を使用
 */
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Leaf, ArrowRight } from "lucide-react";
import { Redirect } from "wouter";

export default function Login() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Leaf className="w-8 h-8 text-emerald-500 mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <Redirect to="/albums" />;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 mx-auto mb-6">
          <Leaf className="w-6 h-6 text-emerald-500" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">My Plants Record</h1>
        <p className="text-muted-foreground mb-8">
          植物の成長を美しく記録しましょう
        </p>
        <a href={getLoginUrl()}>
          <Button className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white h-12 gap-2 text-base">
            ログイン
            <ArrowRight className="w-4 h-4" />
          </Button>
        </a>
      </div>
    </div>
  );
}
