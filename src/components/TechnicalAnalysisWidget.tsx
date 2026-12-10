
"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  symbol: string;
  locale?: string;
};

const intervals = [
  { value: "1m", ar: "دقيقة", en: "1 Min" },
  { value: "5m", ar: "5 دقائق", en: "5 Min" },
  { value: "1h", ar: "ساعة", en: "1 Hour" },
  { value: "4h", ar: "4 ساعات", en: "4 Hours" },
  { value: "1D", ar: "يومي", en: "1 Day" },
  { value: "1W", ar: "أسبوعي", en: "1 Week" },
  { value: "1M", ar: "شهري", en: "1 Month" },
];

export default function TechnicalAnalysisWidget({
  symbol,
  locale = "en",
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const containerId = `tv-analysis-${generatedId.replace(/:/g, "")}`;

  const isArabic = locale === "ar";
  const [activeInterval, setActiveInterval] = useState("1h");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    host.innerHTML = "";

    const container = document.createElement("div");
    container.id = containerId;
    container.className = "tradingview-widget-container";
    container.style.width = "100%";
    container.style.height = "220px";
    container.style.overflow = "hidden";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "220px";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;

    script.textContent = JSON.stringify({
      colorTheme: "dark",
      displayMode: "single",
      isTransparent: true,
      locale: isArabic ? "ar_AE" : "en",
      interval: activeInterval,
      disableInterval: true,
      width: "100%",
      height: 220,
      symbol,
      showIntervalTabs: false,
    });

    container.appendChild(widget);
    container.appendChild(script);
    host.appendChild(container);

    return () => {
      host.innerHTML = "";
    };
  }, [symbol, isArabic, activeInterval, containerId]);

  return (
    <section className="w-full overflow-hidden rounded-xl border border-[#b89445]/30 bg-[#080808]">
      <div className="flex items-center justify-between gap-2 border-b border-[#b89445]/20 px-3 py-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#d6b66b]">
            {isArabic ? "التحليل الفني" : "Technical Analysis"}
          </h3>
          <p className="mt-1 text-[11px] text-gray-500">
            {isArabic ? "ملخص المؤشرات الفنية" : "Technical indicators summary"}
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-[#b89445]/30 px-2 py-1 text-[10px] text-gray-400">
          TradingView
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 p-3 sm:grid-cols-7">
        {intervals.map((item) => {
          const selected = activeInterval === item.value;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setActiveInterval(item.value)}
              aria-pressed={selected}
              className={`rounded-md border px-1 py-2 text-[11px] transition-colors ${
                selected
                  ? "border-[#d6b66b] bg-[#b89445]/15 text-[#e6c77d]"
                  : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-[#b89445]/50 hover:text-[#d6b66b]"
              }`}
            >
              {isArabic ? item.ar : item.en}
            </button>
          );
        })}
      </div>

      <div
        ref={hostRef}
        className="w-full overflow-hidden bg-transparent"
        style={{ height: 220 }}
      />

      <p className="px-3 pb-3 text-center text-[10px] leading-5 text-gray-500">
        {isArabic
          ? "القراءة ملخص آلي للمؤشرات الفنية، وليست توصية استثمارية أو ضماناً لاتجاه السوق."
          : "Automated technical summary, not investment advice or a guarantee of market direction."}
      </p>
    </section>
  );
}
