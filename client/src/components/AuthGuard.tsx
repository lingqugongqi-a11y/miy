/**
 * AuthGuard — 認証ガードコンポーネント
 * 
 * Design: Crystal Window
 * 
 * ログインしていないユーザーがアルバムページにアクセスした場合、
 * 即座にログイン画面へリダイレクトする保護機能。
 * 
 * Loading中は美しいローディング画面を表示し、
 * 認証状態が確定するまでコンテンツを表示しない。
 */
import { useAuth } from "@/contexts/AuthContext";
import { Redirect } from "wouter";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import type { ReactNode } from "react";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { isLoading, isAuthenticated } = useAuth();

  // ローディング中: 美しいスピナーを表示
  if (isLoading) {
    return <LoadingScreen />;
  }

  // 未認証: ログインページへリダイレクト
  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  // 認証済み: コンテンツを表示
  return <>{children}</>;
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Leaf className="w-10 h-10 text-emerald-500" />
        </motion.div>
        <p className="text-sm text-muted-foreground tracking-wider">
          読み込み中...
        </p>
      </motion.div>
    </div>
  );
}

export default AuthGuard;
