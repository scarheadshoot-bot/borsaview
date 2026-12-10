
"use client";

import { useEffect, useRef, useState } from "react";

type TechnicalAnalysisWidgetProps = {
  pairId?: string | number | null;
  pairName: string;
  symbol?: string;
  locale?: string;
};

type IntervalOption = {
  value: string;
  ar: string;
  en: string;
};

const intervals: IntervalOption[] = [
  { value: "5m", ar: "5 دقائق", en: "5 min" },
  { value: "15m", ar: "15 دقيقة", en: "15 min" },
  { value: "1h", ar: "ساعة", en: "1 hour" },
  { value: "1D", ar: "يومي", en: "Daily" },
  { value: "1W", ar: "أسبوعي", en: "Weekly" },
  { value: "1M", ar: "شهري", en: "Monthly" },
];

const symbolMap: Record<string, string> = {
  "XAU/USD": "OANDA:XAUUSD",
  "EUR/USD": "FX:EURUSD",
  "GBP/USD": "FX:GBPUSD",
  "USD/JPY": "FX:USDJPY",
  "USD/CHF": "FX:USDCHF",
  "AUD/USD": "FX:AUDUSD",
  "USD/CAD": "FX:USDCAD",
};

export default function TechnicalAnalysisWidget({
  pairName,
  symbol,
  locale = "ar",
}: TechnicalAnalysisWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState("1D");
  const [reloadKey, setReloadKey] = useState(0);

  const widgetRef = useRef<HTMLDivElement>(null);

  const isArabic = locale === "ar";

  const normalizedName = pairName.replace(/\s/g, "");
  const resolvedSymbol = symbol || symbolMap[normalizedName];

  useEffect(() => {
    if (!isOpen || !resolvedSymbol || !widgetRef.current) {
      return;
    }

    const container = widgetRef.current;
    container.innerHTML = "";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.minHeight = "185px";

    const script = document.createElement("script");

    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";

    script.async = true;
    script.type = "text/javascript";

    const configuration = {
      interval: selectedInterval,
      width: "100%",
      height: 190,
      isTransparent: false,
      symbol: resolvedSymbol,
      showIntervalTabs: false,
      displayMode: "single",
      locale: isArabic ? "ar_AE" : "en",
      colorTheme: "dark",
    };

    script.textContent = JSON.stringify(configuration);

    container.appendChild(widget);
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [
    isOpen,
    selectedInterval,
    resolvedSymbol,
    isArabic,
    reloadKey,
  ]);

  const selectedLabel =
    intervals.find((item) => item.value === selectedInterval);

  return (
    <section className="mt-2 min-w-0">
      {/* SMALL CLOSED BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 rounded-md border border-[#D7B65F]/40 bg-black px-3 py-2 text-[10px] font-medium text-[#D7B65F] transition hover:border-[#D7B65F] hover:bg-[#D7B65F]/10"
      >
        <span aria-hidden="true">⌁</span>

        <span>
          {isArabic ? "التحليل الفني" : "Technical Analysis"}
        </span>

        <span className="text-neutral-400">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {/* EXPANDED PANEL */}
      {isOpen && (
        <div className="mt-3 min-w-0 overflow-hidden rounded-lg border border-[#D7B65F]/25 bg-[#080808] p-3">
          {/* TITLE */}
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-[#D7B65F]">
                {isArabic
                  ? "تقييم المؤشرات الفنية"
                  : "Technical Indicators Rating"}
              </h4>

              <p className="mt-1 text-[10px] text-neutral-500">
                {pairName}
              </p>
            </div>

            <span className="text-[9px] text-neutral-500">
              TradingView
            </span>
          </div>

          {/* TIMEFRAME SELECTOR */}
          <div className="mb-3">
            <p className="mb-2 text-[10px] text-neutral-500">
              {isArabic ? "الفترة الزمنية" : "Timeframe"}
            </p>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {intervals.map((item) => {
                const active = selectedInterval === item.value;

                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setSelectedInterval(item.value);
                      setReloadKey((value) => value + 1);
                    }}
                    aria-pressed={active}
                    className={`shrink-0 rounded-md border px-3 py-2 text-[10px] transition ${
                      active
                        ? "border-[#D7B65F] bg-[#D7B65F]/15 text-[#E7CA80]"
                        : "border-white/10 bg-black text-neutral-400 hover:border-[#D7B65F]/50 hover:text-[#D7B65F]"
                    }`}
                  >
                    {isArabic ? item.ar : item.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SELECTED PERIOD */}
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] text-neutral-500">
              {isArabic ? "التقييم الحالي" : "Current rating"}
            </span>

            <span className="text-[10px] font-semibold text-[#D7B65F]">
              {isArabic
                ? selectedLabel?.ar
                : selectedLabel?.en}
            </span>
          </div>

          {/* TRADINGVIEW WIDGET */}
          {resolvedSymbol ? (
            <div className="min-w-0 overflow-hidden rounded-md border border-white/10 bg-[#131722]">
              <div
                ref={widgetRef}
                className="min-h-[190px] w-full overflow-hidden"
              />
            </div>
          ) : (
            <div className="rounded-md border border-white/10 bg-black p-4">
              <p className="text-xs text-neutral-400">
                {isArabic
                  ? "لم يتم تحديد رمز هذا الأصل في TradingView."
                  : "No TradingView symbol has been configured for this asset."}
              </p>
            </div>
          )}

          {/* SOURCE NOTE */}
          <div className="mt-3 border-t border-white/10 pt-3">
            <p className="text-[9px] leading-6 text-neutral-500">
              {isArabic
                ? "التقييم صادر عن TradingView ويعكس المؤشرات الفنية للفترة المختارة. قد يتغير مع حركة السوق، ولا يمثل ضماناً أو توصية شخصية."
                : "The rating is provided by TradingView and reflects technical indicators for the selected timeframe. It may change with market movements and is not a guarantee or personal recommendation."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
