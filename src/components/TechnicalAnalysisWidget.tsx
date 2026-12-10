
"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  pairId: string;
  pairName: string;
  locale?: string;
};

export default function TechnicalAnalysisWidget({
  pairId,
  pairName,
  locale = "ar",
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [tvInterval, setTvInterval] = useState("1W");

  const hostRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const containerId = `tv-week-month-${generatedId.replace(/:/g, "")}`;

  const isArabic = locale === "ar";

  const symbols: Record<string, string> = {
    "EUR / USD": "FX:EURUSD",
    "GBP / USD": "FX:GBPUSD",
    "USD / JPY": "FX:USDJPY",
    "USD / CHF": "FX:USDCHF",
    "AUD / USD": "FX:AUDUSD",
    "USD / CAD": "FX:USDCAD",
  };

  const tradingViewSymbol = symbols[pairName];

  // TradingView: weekly and monthly technical ratings
  useEffect(() => {
    const host = hostRef.current;

    if (!host || !isOpen || !tradingViewSymbol) return;

    host.innerHTML = "";

    const container = document.createElement("div");
    container.id = containerId;
    container.className = "tradingview-widget-container";
    container.style.width = "100%";
    container.style.height = "280px";
    container.style.overflow = "hidden";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "280px";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;

    script.textContent = JSON.stringify({
      colorTheme: "dark",
      displayMode: "single",
      isTransparent: true,
      locale: isArabic ? "ar_AE" : "en",
      interval: tvInterval,
      disableInterval: true,
      width: "100%",
      height: 280,
      symbol: tradingViewSymbol,
      showIntervalTabs: false,
    });

    container.appendChild(widget);
    container.appendChild(script);
    host.appendChild(container);

    return () => {
      host.innerHTML = "";
    };
  }, [
    isOpen,
    tvInterval,
    tradingViewSymbol,
    isArabic,
    containerId,
  ]);

  const investingUrl =
    `https://ssltools.investing.com/technical_summary.php?pairs=${encodeURIComponent(pairId)}&curr-name-color=%23D7B65F&fields=5m,15m,1h,1d&force_lang=1`;

  return (
    <section className="border-t border-[#D7B65F]/15 bg-[#080808] px-3 py-2">
      {/* Compact button */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] text-gray-500">
            {isArabic ? "مصادر التحليل الفني" : "Technical Analysis Sources"}
          </p>

          <p className="mt-0.5 text-xs font-semibold text-[#D7B65F]">
            {pairName}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          className="flex shrink-0 items-center gap-2 rounded-md border border-[#D7B65F]/50 px-3 py-2 text-[11px] text-[#D7B65F] transition hover:bg-[#D7B65F]/10"
        >
          <span>
            {isArabic ? "التوصيات الفنية" : "Technical Ratings"}
          </span>
          <span>{isOpen ? "−" : "+"}</span>
        </button>
      </div>

      {/* Expanded ratings */}
      {isOpen && (
        <div className="mt-3 space-y-3">

          {/* Investing.com */}
          <div className="overflow-hidden rounded-lg border border-[#D7B65F]/20 bg-black">
            <div className="flex items-center justify-between border-b border-[#D7B65F]/15 px-3 py-2">
              <div>
                <p className="text-xs font-semibold text-[#D7B65F]">
                  Investing.com
                </p>
                <p className="text-[10px] text-gray-500">
                  {isArabic
                    ? "5 دقائق · 15 دقيقة · ساعة · يومي"
                    : "5m · 15m · 1h · Daily"}
                </p>
              </div>

              <span className="text-[9px] text-gray-500">
                Technical Summary
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <iframe
                title={`Investing.com ${pairName}`}
                src={investingUrl}
                width="505"
                height="274"
                frameBorder="0"
                scrolling="no"
                allowTransparency
                marginWidth={0}
                marginHeight={0}
                className="block max-w-none"
              />
            </div>
          </div>

          {/* TradingView */}
          {tradingViewSymbol && (
            <div className="overflow-hidden rounded-lg border border-[#D7B65F]/20 bg-black">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7B65F]/15 px-3 py-2">
                <div>
                  <p className="text-xs font-semibold text-[#D7B65F]">
                    TradingView
                  </p>
                  <p className="text-[10px] text-gray-500">
                    {isArabic
                      ? "التقييم الفني للفترات الطويلة"
                      : "Long-term technical rating"}
                  </p>
                </div>

                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setTvInterval("1W")}
                    aria-pressed={tvInterval === "1W"}
                    className={`rounded border px-3 py-1.5 text-[10px] ${
                      tvInterval === "1W"
                        ? "border-[#D7B65F] bg-[#D7B65F]/15 text-[#D7B65F]"
                        : "border-white/10 text-gray-400"
                    }`}
                  >
                    {isArabic ? "أسبوعي" : "Weekly"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTvInterval("1M")}
                    aria-pressed={tvInterval === "1M"}
                    className={`rounded border px-3 py-1.5 text-[10px] ${
                      tvInterval === "1M"
                        ? "border-[#D7B65F] bg-[#D7B65F]/15 text-[#D7B65F]"
                        : "border-white/10 text-gray-400"
                    }`}
                  >
                    {isArabic ? "شهري" : "Monthly"}
                  </button>
                </div>
              </div>

              <div
                ref={hostRef}
                className="w-full overflow-hidden"
                style={{ height: 280 }}
              />
            </div>
          )}

          <p className="px-1 text-center text-[10px] leading-5 text-gray-500">
            {isArabic
              ? "القراءات من مزودي البيانات، وقد تختلف النتائج بين المصادر. ليست توصيات مضمونة."
              : "Ratings are provided by external sources and may differ. They are not guaranteed recommendations."}
          </p>
        </div>
      )}
    </section>
  );
}
