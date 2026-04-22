/**
 * About — サイトについて / 運営者情報ページ
 * Google AdSense審査に必要な運営者情報ページ。
 * Design: Crystal Window
 */
import { Link } from "wouter";
import { ArrowLeft, Info } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="container flex items-center h-16">
          <Link href="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">トップに戻る</span>
          </Link>
        </div>
      </header>

      <main className="container max-w-3xl py-12 px-4">
        <div className="flex items-center gap-3 mb-8">
          <Info className="w-6 h-6 text-emerald-500" />
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'DM Serif Display', serif" }}>
            このサイトについて
          </h1>
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">My Plants Record とは</h2>
            <p>
              My Plants Recordは、植物の成長を美しいデジタルフォトアルバムとして
              記録・観賞するためのWebアプリケーションです。
            </p>
            <p>
              植物を育てる楽しさを、写真を通じて記録し、振り返ることができます。
              オニオンスキニング機能を使った撮影アシストや、タイムラプス動画の生成など、
              植物の成長を視覚的に楽しむための機能を提供しています。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">主な機能</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>アルバム管理</strong> — 品種ごとにアルバムを作成し、成長記録を整理</li>
              <li><strong>ギャラリービュー</strong> — Masonryレイアウトで写真を美しく表示</li>
              <li><strong>撮影アシスト</strong> — オニオンスキニングで前回と同じ構図を再現</li>
              <li><strong>タイムラプス</strong> — 写真を繋ぎ合わせて成長動画を生成</li>
              <li><strong>メモ・日付管理</strong> — 各写真に個別のメモと撮影日を記録</li>
              <li><strong>ダークモード</strong> — ライト/ダークテーマの切り替え</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">利用技術</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>React + TypeScript + Tailwind CSS</li>
              <li>Firebase Authentication / Firestore</li>
              <li>Cloudinary（画像ホスティング）</li>
              <li>Framer Motion（アニメーション）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">お問い合わせ</h2>
            <p>
              本サービスに関するご質問、ご要望、不具合のご報告は、
              ログイン後のアプリ内からお問い合わせいただけます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">関連リンク</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <Link href="/privacy" className="text-emerald-600 dark:text-emerald-400 underline">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-emerald-600 dark:text-emerald-400 underline">
                  利用規約
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
