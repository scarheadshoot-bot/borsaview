
"use client";

import { useEffect, useRef, useState } from "react";

type TechnicalAnalysisWidgetProps = {
  pairId: string | number | null;
  pairName: string;
  symbol: string;
  locale?: string;
};

export default function TechnicalAnalysisWidget({
  pairId,
  pairName,
  symbol,
  locale = "ar",
}: TechnicalAnalysisWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tvInterval, setTvInterval] = useState<"1W" | "1M">("1W");
  const tradingViewRef = useRef<HTMLDivElement>(null);

  const isArabic = locale === "ar";

  useEffect(() => {
    if (!isOpen || !tradingViewRef.current) return;

    const container = tradingViewRef.current;
    container.innerHTML = "";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;
    script.type = "text/javascript";

    const config = {
      interval: tvInterval,
      width: "100%",
      height: "220",
      isTransparent: true,
      symbol,
      showIntervalTabs: false,
      displayMode: "single",
      locale: isArabic ? "ar_AE" : "en",
      colorTheme: "dark",
    };

    script.textContent = JSON.stringify(config);

    container.appendChild(widget);
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [isOpen, tvInterval, symbol, isArabic]);

  const investingUrl = pairId
    ? `https://ssltools.investing.com/technical_summary.php?pairs=${encodeURIComponent(
        String(pairId)
      )}&curr-name-color=%230059B0&fields=5m,15m,1h,1d&force_lang=1`
    : null;

  return (
    <div className="mt-2 min-w-0">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 rounded-md border border-[#b99b55]/35 bg-black/80 px-3 py-2 text-[10px] text-[#d5bb78] transition-all hover:border-[#d5bb78] hover:bg-[#b99b55]/10"
      >
        <span className="text-xs">⌁</span>

        <span>
          {isOpen
            ? isArabic
              ? "إخفاء التحليل الفني"
              : "Hide Technical Analysis"
            : isArabic
              ? "التحليل الفني"
              : "Technical Analysis"}
        </span>

        <span className="text-[9px] text-neutral-400">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="mt-3 space-y-4 rounded-lg border border-[#b99b55]/20 bg-[#080808] p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-right">
              <h4 className="text-xs font-semibold text-[#d5bb78]">
                {isArabic ? "التحليل الفني" : "Technical Analysis"}
              </h4>
              <p className="mt-1 text-[10px] text-neutral-500">
                {pairName}
              </p>
            </div>

            <span className="text-[9px] text-neutral-500">
              TradingView
            </span>
          </div>

          {/* Investing.com: الفترات المتاحة فقط */}
          {investingUrl && (
            <div className="min-w-0 overflow-hidden rounded-md border border-white/10 bg-black p-2">
              <div className="mb-2 text-[10px] text-neutral-400">
                {isArabic
                  ? "ملخص المؤشرات - Investing.com"
                  : "Technical Summary - Investing.com"}
              </div>

              <iframe
                title={`Investing.com technical summary ${pairName}`}
                src={investingUrl}
                width="100%"
                height="274"
                frameBorder="0"
                scrolling="no"
                loading="lazy"
                className="block w-full max-w-full border-0 bg-black"
              />

              <p className="mt-2 text-[9px] leading-5 text-neutral-500">
                {isArabic
                  ? "الفترات المعروضة: 5 دقائق، 15 دقيقة، ساعة، يوم."
                  : "Available periods: 5 minutes, 15 minutes, 1 hour, 1 day."}
              </p>
            </div>
          )}

          {!investingUrl && (
            <div className="rounded-md border border-white/10 bg-black p-3">
              <p className="text-[10px] leading-6 text-neutral-400">
                {isArabic
                  ? "لا يتوفر لهذا الأصل معرف Investing.com المعتمد في إعدادات الصفحة. لذلك لن نعرض بيانات غير مؤكدة."
                  : "No verified Investing.com ID is configured for this asset, so no unverified data is displayed."}
              </p>
            </div>
          )}

          {/* TradingView: الأسبوعي والشهري */}
          <div className="min-w-0 overflow-hidden rounded-md border border-white/10 bg-black p-2">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[10px] text-neutral-400">
                {isArabic
                  ? "التحليل للفترات الطويلة"
                  : "Long-term Technical Analysis"}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setTvInterval("1W")}
                  className={`rounded px-3 py-1.5 text-[10px] transition-colors ${
                    tvInterval === "1W"
                      ? "border border-[#c9ad68]/60 bg-[#c9ad68]/15 text-[#e2c77f]"
                      : "border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {isArabic ? "أسبوعي" : "Weekly"}
                </button>

                <button
                  type="button"
                  onClick={() => setTvInterval("1M")}
                  className={`rounded px-3 py-1.5 text-[10px] transition-colors ${
                    tvInterval === "1M"
                      ? "border border-[#c9ad68]/60 bg-[#c9ad68]/15 text-[#e2c77f]"
                      : "border border-white/10 text-neutral-400 hover:text-white"
                  }`}
                >
                  {isArabic ? "شهري" : "Monthly"}
                </button>
              </div>
            </div>

            <div
              ref={tradingViewRef}
              className="min-h-[220px] w-full overflow-hidden"
            />
          </div>

          <p className="text-[9px] leading-5 text-neutral-500">
            {isArabic
              ? "هذه مؤشرات فنية من مصادر خارجية، وقد تختلف نتائجها باختلاف الفترة الزمنية. لا تمثل ضماناً لاتجاه السوق."
              : "These are third-party technical indicators. Results may vary by timeframe and do not guarantee market direction."}
          </p>
        </div>
      )}
    </div>
  );
}
