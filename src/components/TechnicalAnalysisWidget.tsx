
"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  symbol: string;
  locale?: string;
};

const intervals = [
  { value: "1m", ar: "1د", en: "1m" },
  { value: "5m", ar: "5د", en: "5m" },
  { value: "1h", ar: "1س", en: "1h" },
  { value: "4h", ar: "4س", en: "4h" },
  { value: "1D", ar: "يوم", en: "1D" },
  { value: "1W", ar: "أسبوع", en: "1W" },
  { value: "1M", ar: "شهر", en: "1M" },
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
    container.style.height = "145px";
    container.style.overflow = "hidden";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "145px";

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
      height: 145,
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
    <section className="w-full overflow-hidden rounded-lg border border-[#b89445]/25 bg-[#080808]">
      <div className="flex items-center justify-between gap-2 px-3 pt-2">
        <span className="text-xs font-semibold text-[#d6b66b]">
          {isArabic ? "التحليل الفني" : "Technical Analysis"}
        </span>

        <span className="text-[9px] text-gray-500">
          TradingView
        </span>
      </div>

      <div className="flex gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {intervals.map((item) => {
          const selected = activeInterval === item.value;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setActiveInterval(item.value)}
              aria-pressed={selected}
              className={`shrink-0 rounded border px-2.5 py-1 text-[10px] transition-colors ${
                selected
                  ? "border-[#d6b66b] bg-[#b89445]/15 text-[#e6c77d]"
                  : "border-white/10 text-gray-400 hover:border-[#b89445]/50"
              }`}
            >
              {isArabic ? item.ar : item.en}
            </button>
          );
        })}
      </div>

      <div
        ref={hostRef}
        className="w-full overflow-hidden"
        style={{ height: 145 }}
      />
    </section>
  );
}
