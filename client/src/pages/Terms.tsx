/**
 * Terms — 利用規約ページ
 * Google AdSense審査に必要な法的ページ。
 * Design: Crystal Window
 */
import { Link } from "wouter";
import { ArrowLeft, FileText } from "lucide-react";

export default function Terms() {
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
          <FileText className="w-6 h-6 text-emerald-500" />
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'DM Serif Display', serif" }}>
            利用規約
          </h1>
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-foreground/80 leading-relaxed">
          <p className="text-muted-foreground text-sm">最終更新日: 2025年2月26日</p>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第1条（適用）</h2>
            <p>
              本利用規約（以下「本規約」）は、My Plants Record（以下「本サービス」）の
              利用に関する条件を定めるものです。ユーザーは、本サービスを利用することにより、
              本規約に同意したものとみなされます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第2条（アカウント）</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>ユーザーは、正確な情報を提供してアカウントを登録する必要があります。</li>
              <li>アカウントの管理責任はユーザーにあり、第三者への貸与・譲渡はできません。</li>
              <li>パスワードの管理はユーザーの責任で行ってください。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第3条（サービスの内容）</h2>
            <p>本サービスは、以下の機能を提供します：</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>植物の成長記録としての写真アルバム管理</li>
              <li>写真のアップロード・整理・閲覧</li>
              <li>カメラ撮影機能（オニオンスキニング付き）</li>
              <li>タイムラプス動画の生成</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第4条（禁止事項）</h2>
            <p>ユーザーは、以下の行為を行ってはなりません：</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>法令または公序良俗に違反する行為</li>
              <li>他のユーザーまたは第三者の権利を侵害する行為</li>
              <li>不正アクセスまたはサーバーに過度の負荷をかける行為</li>
              <li>本サービスの運営を妨害する行為</li>
              <li>違法なコンテンツ、わいせつなコンテンツのアップロード</li>
              <li>営利目的での無断利用</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第5条（コンテンツの権利）</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>ユーザーがアップロードしたコンテンツ（写真、メモ等）の著作権はユーザーに帰属します。</li>
              <li>ユーザーは、本サービスの提供に必要な範囲で、コンテンツの利用を許諾するものとします。</li>
              <li>運営者は、ユーザーのコンテンツを本サービスの提供以外の目的で使用しません。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第6条（広告の表示）</h2>
            <p>
              本サービスでは、Google AdSenseを含む第三者の広告を表示する場合があります。
              広告の内容は広告提供者によって管理されており、本サービスの運営者は
              広告の内容について責任を負いません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第7条（サービスの変更・停止）</h2>
            <p>
              運営者は、事前の通知なく本サービスの内容を変更、または一時的もしくは
              永続的に停止することがあります。これによりユーザーに生じた損害について、
              運営者は責任を負いません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第8条（免責事項）</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>本サービスは「現状有姿」で提供され、特定の目的への適合性を保証するものではありません。</li>
              <li>データの消失、サービスの中断等により生じた損害について、運営者は責任を負いません。</li>
              <li>ユーザーは、重要なデータのバックアップを自身の責任で行ってください。</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第9条（アカウントの削除）</h2>
            <p>
              ユーザーはいつでもアカウントを削除することができます。
              アカウント削除後、関連するデータは合理的な期間内に削除されます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第10条（規約の変更）</h2>
            <p>
              運営者は、必要に応じて本規約を変更することがあります。
              変更後の規約は、本サービス上に掲載した時点で効力を生じます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mt-8 mb-3">第11条（準拠法・管轄）</h2>
            <p>
              本規約は日本法に準拠し、本サービスに関する紛争は、
              日本国の裁判所を第一審の専属的合意管轄裁判所とします。
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
