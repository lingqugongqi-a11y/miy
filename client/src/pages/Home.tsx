/**
 * Home / Landing Page
 * 
 * Design: Crystal Window — グラスモーフィズム × バイオフィリックデザイン
 * 
 * 未ログインユーザーにはランディングページを表示。
 * ログイン済みユーザーはアルバム一覧にリダイレクト。
 *
 * IMPORTANT: すべてのフック呼び出しは早期returnの前に配置すること。
 */
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Link, Redirect } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Leaf, Camera, Clock, Layers, ArrowRight } from "lucide-react";

const HERO_BG_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/hK5fzzRtgjmHwqFVqo1nhe/sandbox/egcJ8jvjJoI4m3lKZp4u6s-img-1_1771857709000_na1fn_aGF3b3J0aGlhLWhlcm8tYmc.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaEs1Znp6UnRnam1Id3FGVnFvMW5oZS9zYW5kYm94L2VnY0o4anZqSm9JNG0zbEtacDR1NnMtaW1nLTFfMTc3MTg1NzcwOTAwMF9uYTFmbl9hR0YzYjNKMGFHbGhMV2hsY204dFltYy5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rEK9q0CayNVtidwz2Haicw0yQHR351-y1~xp4Kh~kZ8Da~1858oW4GqQbcEmqUUyjQhRtJ5REwfo29qwlAVtrVOjTenKinc1FLOBNYz~yNF9z754hR2wO4rRRxt6PneZtO4Um4BRW8uQvmGLxfUSajVRCKQb0clk~Rp9OQYlCx-nQ-LP4Ifhjk9LCS37Z3h2nJN0TGJVRwhWFRUXAkFsxlIH24mt47vhdf2-jpLaXHQxuFlYEumLHRs2DEc9GCFAW5Lk6hOARSIzIjUKc2LC8l0GJ-5jHfgnu~0buMXen1nlodf030bG223D~7~48EE2TpiMP1HFnwpzOLDW~qXt3A__";

const PATTERN_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/hK5fzzRtgjmHwqFVqo1nhe/sandbox/egcJ8jvjJoI4m3lKZp4u6s-img-4_1771857717000_na1fn_aGF3b3J0aGlhLXBhdHRlcm4.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvaEs1Znp6UnRnam1Id3FGVnFvMW5oZS9zYW5kYm94L2VnY0o4anZqSm9JNG0zbEtacDR1NnMtaW1nLTRfMTc3MTg1NzcxNzAwMF9uYTFmbl9hR0YzYjNKMGFHbGhMWEJoZEhSbGNtNC5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=a6Yba367rn5dpQymIqljESfWIld4gP3FJ50YCWjBtgm1CdOdxUuaAjy0bmGzmpoop4U8e11f4xHvrtuHVMyFwbACTlO-b0TwIllO9FQh3uPDEzTYPD5FBN95-FtPireuakH12Wxz~BxxQY8-zqpo6sfqMh7g7tMD8tYEy4Lnc5Swx04zhVc5maMOslJCwkxodwei8Q2tOCu5N8atIfAVLJN7YZqDzBQVD7W73JeUlKAry2aimiO3tplyQ1t3W6-zghHXJquNZdSCxaGSac2~3gfctfPYoPkAatILzdGemkSInbZIkLYo5-mKSohUhrAzoCE8R4WjlTrvokAyM1A~rw__";

const features = [
  {
    icon: Camera,
    title: "撮影アシスト",
    description:
      "オニオンスキニング機能で、前回の写真を薄く重ねて撮影。完璧な連続性を実現します。",
  },
  {
    icon: Layers,
    title: "美しいギャラリー",
    description:
      "Masonryレイアウトで写真を美しく配置。スワイプで成長の歩みを追えます。",
  },
  {
    icon: Clock,
    title: "タイムラプス",
    description:
      "アルバム内の写真を繋ぎ合わせ、成長動画を自動生成。育てる楽しさを再発見。",
  },
];

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  const { user, isAuthenticated } = useAuth();

  // ── EARLY RETURNS AFTER ALL HOOKS ──

  // Already authenticated → redirect to albums
  if (isAuthenticated) {
    return <Redirect to="/albums" />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/30">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/10">
              <Leaf className="w-5 h-5 text-emerald-500" />
            </div>
            <span
              className="text-lg font-bold tracking-tight text-foreground"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              My Plants Record
            </span>
          </div>
          <Link to="/login">
            <Button
              variant="outline"
              className="rounded-xl border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400"
            >
              ログイン
            </Button>
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-16">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG_URL})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />

        <div className="relative container">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-medium text-emerald-500 mb-4 tracking-wider uppercase">
                Digital Growth Album
              </p>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6"
                style={{ fontFamily: "'DM Serif Display', serif" }}
              >
                植物の
                <br />
                <span className="text-emerald-500">成長を、美しく。</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-md">
                一株ごとの成長を「一冊のアルバム」として記録。
                撮影アシスト、タイムラプス生成で、育てる楽しさを再発見しましょう。
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/login">
                  <Button className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white h-12 px-6 gap-2 text-base">
                    はじめる
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="container py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-emerald-500 mb-2 tracking-wider uppercase">
            Features
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            育てる楽しさを、デジタルで
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-6 rounded-2xl border border-border/50 bg-card hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-emerald-500" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Showcase ── */}
      <section className="container pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-medium text-emerald-500 mb-2 tracking-wider uppercase">
              Crystal Clear
            </p>
            <h2
              className="text-3xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              窓の透明感を、そのままに
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              植物の美しさを最大限に引き出すため、クリーンなデザインと
              余白を活かしたレイアウトで、あなたの植物が主役になります。
            </p>
            <Link to="/login">
              <Button
                variant="outline"
                className="rounded-xl border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400 gap-2"
              >
                アルバムを始める
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={PATTERN_URL}
                alt="植物のパターン"
                className="w-full aspect-square object-cover"
              />
            </div>
            {/* Decorative glass card */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 p-4 rounded-xl bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-white/30 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">H. cooperi</p>
                  <p className="text-xs text-muted-foreground">Day 127</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-border/50">
        <div className="container py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-2xl sm:text-3xl font-bold text-foreground mb-4"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              あなたの植物の物語を始めましょう
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              無料でアカウントを作成し、今日から成長記録を始めましょう。
            </p>
            <Link to="/login">
              <Button className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white h-12 px-8 gap-2 text-base">
                無料ではじめる
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border/50">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-500" />
              <p className="text-xs text-muted-foreground">
                My Plants Record
              </p>
            </div>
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
          <p className="text-center text-[10px] text-muted-foreground/60 mt-3">
            Crafted with care for plant lovers
          </p>
        </div>
      </footer>
    </div>
  );
}
