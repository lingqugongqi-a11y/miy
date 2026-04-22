/**
 * AdSlot — Google AdSense 広告スロットコンポーネント
 *
 * ca-pub-8920343834812933 をデフォルトのクライアントIDとして使用。
 * AdSenseが読み込まれていない場合はプレースホルダーを表示。
 *
 * 使い方:
 *   <AdSlot format="horizontal" />   — 横長バナー（写真下部など）
 *   <AdSlot format="rectangle" />    — レクタングル（ギャラリー下部）
 *   <AdSlot format="infeed" />       — インフィード（アルバム一覧下部）
 */
import { useEffect, useRef } from "react";

type AdFormat = "horizontal" | "rectangle" | "infeed";

interface AdSlotProps {
  format?: AdFormat;
  className?: string;
  /** AdSense slot ID (各広告ユニット固有のID) */
  adSlot?: string;
}

const AD_CLIENT = "ca-pub-8920343834812933";

// AdSense が読み込まれているかチェック
const isAdSenseLoaded = () => {
  return typeof window !== "undefined" && (window as any).adsbygoogle !== undefined;
};

const formatConfig: Record<AdFormat, { minHeight: string; label: string }> = {
  horizontal: { minHeight: "90px", label: "広告" },
  rectangle: { minHeight: "250px", label: "広告" },
  infeed: { minHeight: "120px", label: "広告" },
};

export default function AdSlot({
  format = "horizontal",
  className = "",
  adSlot,
}: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const config = formatConfig[format];

  useEffect(() => {
    // AdSenseスクリプトが読み込まれたら広告をpush
    if (isAdSenseLoaded() && !pushed.current && adRef.current) {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
        pushed.current = true;
      } catch (e) {
        // 重複pushエラーを無視
        console.warn("AdSense push:", e);
      }
    }
  }, []);

  // AdSense auto ads — adSlotが未設定でもauto adsが表示される場合がある
  return (
    <div className={`ad-container my-4 ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", minHeight: config.minHeight, textAlign: "center" }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={adSlot || "auto"}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      {/* AdSense未配信時のフォールバック表示 */}
      {!isAdSenseLoaded() && (
        <div
          className="flex items-center justify-center rounded-xl border border-dashed border-border/50 bg-muted/30"
          style={{ minHeight: config.minHeight }}
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground/40">
            {config.label}
          </span>
        </div>
      )}
    </div>
  );
}
