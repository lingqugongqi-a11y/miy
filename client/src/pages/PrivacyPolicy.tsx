/**
 * PrivacyPolicy — プライバシーポリシーページ
 * Google AdSense審査に必要な法的ページ。
 * Design: Crystal Window
 */
import { Link } from "wouter";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPolicy() {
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
          <Shield className="w-6 h-6 text-emerald-500" />
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'DM Serif Display', serif" }}>
            プライバシーポリシー
          </h1>
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-foreground/80 leading-relaxed">
          <p className="text-muted-foreground text-sm">最終更新日: 2025年2月26日</p>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">1. はじめに</h2>
            <p>
              My Plants Record（以下「本サービス」）は、ユーザーのプライバシーを尊重し、
              個人情報の保護に努めます。本プライバシーポリシーは、本サービスにおける
              個人情報の収集、使用、保護について説明します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">2. 収集する情報</h2>
            <p>本サービスでは、以下の情報を収集する場合があります：</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>アカウント情報</strong>：メールアドレス、表示名（登録時に提供いただく情報）</li>
              <li><strong>コンテンツデータ</strong>：アップロードされた写真、アルバム名、メモなどのユーザー作成コンテンツ</li>
              <li><strong>利用データ</strong>：アクセスログ、ブラウザ情報、デバイス情報、IPアドレス</li>
              <li><strong>Cookie情報</strong>：認証状態の維持および広告配信のために使用されるCookie</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">3. 情報の利用目的</h2>
            <p>収集した情報は、以下の目的で利用します：</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>ユーザーアカウントの認証と管理</li>
              <li>サービスの提供・維持・改善</li>
              <li>ユーザーサポートの提供</li>
              <li>広告の配信（Google AdSenseを含む）</li>
              <li>サービスの利用状況の分析</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">4. 第三者サービスの利用</h2>
            <p>本サービスでは、以下の第三者サービスを利用しています：</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>
                <strong>Firebase（Google）</strong>：認証、データベース機能の提供。
                Googleのプライバシーポリシーは
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 underline"> こちら</a>
                をご覧ください。
              </li>
              <li>
                <strong>Cloudinary</strong>：画像のホスティングと配信。
                Cloudinaryのプライバシーポリシーは
                <a href="https://cloudinary.com/privacy" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 underline"> こちら</a>
                をご覧ください。
              </li>
              <li>
                <strong>Google AdSense</strong>：広告の配信。Google AdSenseはCookieを使用して、
                ユーザーの興味に基づいた広告を表示する場合があります。
                詳細は
                <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 underline"> Googleの広告ポリシー</a>
                をご覧ください。
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">5. Cookieの使用</h2>
            <p>
              本サービスでは、以下の目的でCookieを使用します：
            </p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>認証Cookie</strong>：ログイン状態を維持するために必要なCookie</li>
              <li><strong>分析Cookie</strong>：サービスの利用状況を把握するためのCookie</li>
              <li><strong>広告Cookie</strong>：Google AdSenseによるパーソナライズド広告の配信に使用されるCookie</li>
            </ul>
            <p className="mt-2">
              ユーザーはブラウザの設定からCookieを無効にすることができますが、
              一部の機能が正常に動作しなくなる場合があります。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">6. データの保護</h2>
            <p>
              ユーザーの個人情報を保護するため、適切な技術的・組織的措置を講じています。
              ただし、インターネット上のデータ送信は完全に安全であることを保証するものではありません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">7. ユーザーの権利</h2>
            <p>ユーザーは以下の権利を有します：</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>自身の個人情報へのアクセス・訂正・削除の請求</li>
              <li>アカウントの削除の請求</li>
              <li>広告のパーソナライズの無効化（Googleの広告設定から変更可能）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">8. 児童のプライバシー</h2>
            <p>
              本サービスは13歳未満の児童を対象としていません。
              13歳未満の児童から意図的に個人情報を収集することはありません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">9. ポリシーの変更</h2>
            <p>
              本プライバシーポリシーは、必要に応じて更新される場合があります。
              重要な変更がある場合は、本サービス上で通知します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">10. お問い合わせ</h2>
            <p>
              プライバシーに関するご質問やご要望がございましたら、
              アプリ内のお問い合わせ機能よりご連絡ください。
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
