/**
 * Privacy Policy & Terms of Service Page
 */
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="container flex items-center h-16">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold text-foreground ml-4">プライバシーポリシー・利用規約</h1>
        </div>
      </header>

      <main className="container py-12 max-w-3xl">
        {/* Privacy Policy */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-4">プライバシーポリシー</h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">1. 個人情報の収集</h3>
              <p>
                My Plants Record（以下「本サービス」）は、ユーザーが登録時に提供するメールアドレスおよびユーザー名などの情報を収集します。また、写真や植物の成長記録などのコンテンツも収集・保存します。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">2. 個人情報の利用</h3>
              <p>
                収集した個人情報は以下の目的で使用されます：
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>ユーザーアカウントの管理</li>
                <li>本サービスの提供・改善</li>
                <li>ユーザーサポートの提供</li>
                <li>利用規約違反の調査</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">3. 個人情報の保護</h3>
              <p>
                本サービスは、ユーザーの個人情報を保護するため、適切なセキュリティ対策を実施しています。ただし、インターネット上の通信は完全に安全であることを保証できません。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">4. 第三者への提供</h3>
              <p>
                本サービスは、ユーザーの同意なしに個人情報を第三者に提供することはありません。ただし、法律に基づく要求がある場合は、この限りではありません。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">5. Cookie の使用</h3>
              <p>
                本サービスは、ユーザー体験を向上させるため、Cookie を使用しています。ブラウザの設定で Cookie を無効にすることができます。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">6. 広告について</h3>
              <p>
                本サービスは Google AdSense を使用して広告を配信しています。Google は、ユーザーの興味に基づいて広告をカスタマイズするため、Cookie を使用する場合があります。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">7. ポリシーの変更</h3>
              <p>
                本ポリシーは予告なく変更される場合があります。変更後は、このページに掲載された新しいポリシーが適用されます。
              </p>
            </div>
          </div>
        </section>

        {/* Terms of Service */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">利用規約</h2>
          
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">1. サービスの利用</h3>
              <p>
                本サービスを利用することで、ユーザーはこの利用規約に同意したものとみなされます。本サービスは、ユーザーが 13 歳以上であることを前提としています。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">2. ユーザーアカウント</h3>
              <p>
                ユーザーは、自分のアカウント情報を正確に保つ責任があります。パスワードは秘密に保ち、他者と共有しないでください。アカウントに関連するすべての活動について、ユーザーは責任を負います。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">3. コンテンツの所有権</h3>
              <p>
                ユーザーが本サービスにアップロードした写真や記録は、ユーザーの所有物です。ただし、本サービスはこれらのコンテンツを保存・表示するための権利を有します。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">4. 禁止事項</h3>
              <p>
                ユーザーは以下の行為を行わないことに同意します：
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>違法または有害なコンテンツのアップロード</li>
                <li>他者の知的財産権の侵害</li>
                <li>本サービスへの不正アクセス</li>
                <li>スパムまたはハラスメント行為</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">5. サービスの中断</h3>
              <p>
                本サービスは、予告なくサービスを中断、変更、または終了する権利を有します。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">6. 免責事項</h3>
              <p>
                本サービスは「現状のまま」提供されます。本サービスの利用により生じたいかなる損害についても、本サービスは責任を負いません。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">7. 規約の変更</h3>
              <p>
                本規約は予告なく変更される場合があります。変更後は、このページに掲載された新しい規約が適用されます。
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">8. お問い合わせ</h3>
              <p>
                本ポリシーまたは利用規約に関するご質問は、お気軽にお問い合わせください。
              </p>
            </div>
          </div>
        </section>

        {/* Back Button */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <Link href="/">
            <Button variant="outline" className="rounded-xl">
              ホームに戻る
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
