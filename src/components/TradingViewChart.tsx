
"use client";

import { useEffect, useId, useState } from "react";

type TradingViewChartProps = {
  symbol: string;
  interval?: string;
  locale?: string;
  height?: number;
};

const TIMEFRAMES = [
  { labelAr: "1 دقيقة", labelEn: "1 Min", value: "1m" },
  { labelAr: "5 دقائق", labelEn: "5 Min", value: "5m" },
  { labelAr: "ساعة", labelEn: "1 Hour", value: "1h" },
  { labelAr: "4 ساعات", labelEn: "4 Hours", value: "4h" },
  { labelAr: "أسبوع", labelEn: "1 Week", value: "1W" },
  { labelAr: "شهر", labelEn: "1 Month", value: "1M" },
];

export default function TradingViewChart({
  symbol,
  interval = "D",
  locale = "en",
  height = 250,
}: TradingViewChartProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1h");

  const chartRefId = useId();
  const analysisRefId = useId();

  const chartId = `tv-chart-${chartRefId.replace(/:/g, "")}`;
  const analysisId = `tv-analysis-${analysisRefId.replace(/:/g, "")}`;

  const isArabic = locale === "ar";

  // الرسم البياني
  useEffect(() => {
    const host = document.getElementById(chartId);
    if (!host) return;

    host.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.className = "tradingview-widget-container__widget";
    widgetContainer.style.width = "100%";
    widgetContainer.style.height = `${height}px`;

    host.appendChild(widgetContainer);

    const script = document.createElement("script");

    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.async = true;

    script.textContent = JSON.stringify({
      autosize: false,
      width: "100%",
      height,
      symbol,
      interval,
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: isArabic ? "ar_AE" : "en",
      allow_symbol_change: false,
      calendar: false,
      hide_side_toolbar: true,
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: false,
      backgroundColor: "#050505",
      gridColor: "rgba(215,182,95,0.06)",
      support_host: "https://www.tradingview.com",
    });

    host.appendChild(script);

    return () => {
      host.innerHTML = "";
    };
  }, [symbol, interval, locale, height, chartId, isArabic]);

  // مؤشر التحليل الفني
  useEffect(() => {
    const host = document.getElementById(analysisId);
    if (!host) return;

    host.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.className =
      "tradingview-widget-container__widget";

    widgetContainer.style.width = "100%";
    widgetContainer.style.minHeight = "175px";

    host.appendChild(widgetContainer);

    const script = document.createElement("script");

    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";

    script.async = true;

    script.textContent = JSON.stringify({
      interval: selectedTimeframe,
      width: "100%",
      height: 175,
      isTransparent: true,
      colorTheme: "dark",
      displayMode: "single",
      showIntervalTabs: false,
      disableInterval: true,
      locale: isArabic ? "ar" : "en",
      symbol,
      largeChartUrl: "https://www.tradingview.com/",
    });

    host.appendChild(script);

    return () => {
      host.innerHTML = "";
    };
  }, [symbol, selectedTimeframe, locale, analysisId, isArabic]);

  return (
    <div className="w-full space-y-3 bg-[#050505]">

      {/* CHART */}

      <div
        id={chartId}
        className="w-full overflow-hidden bg-[#050505]"
        style={{ minHeight: height }}
      />

      {/* TECHNICAL ANALYSIS */}

      <div className="mx-2 overflow-hidden rounded-xl border border-[#D7B65F]/25 bg-[#090b09]">

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7B65F]/20 px-4 py-3">

          <div>
            <h4 className="text-sm font-bold text-[#D7B65F]">
              {isArabic ? "التحليل الفني" : "Technical Analysis"}
            </h4>

            <p className="mt-1 text-[10px] text-gray-500">
              {isArabic
                ? "ملخص المؤشرات الفنية من TradingView"
                : "TradingView technical indicators summary"}
            </p>
          </div>

          <span className="rounded-full border border-[#D7B65F]/25 px-2 py-1 text-[9px] text-[#D7B65F]">
            LIVE ANALYSIS
          </span>

        </div>

        {/* TIMEFRAME SELECTOR */}

        <div className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-6">

          {TIMEFRAMES.map((timeframe) => {
            const active =
              selectedTimeframe === timeframe.value;

            return (
              <button
                key={timeframe.value}
                type="button"
                onClick={() =>
                  setSelectedTimeframe(timeframe.value)
                }
                className={`rounded-lg border px-2 py-2 text-[11px] font-medium transition ${
                  active
                    ? "border-[#D7B65F] bg-[#D7B65F]/15 text-[#E2C47E]"
                    : "border-white/10 bg-black/30 text-gray-400 hover:border-[#D7B65F]/50 hover:text-[#E2C47E]"
                }`}
              >
                {isArabic
                  ? timeframe.labelAr
                  : timeframe.labelEn}
              </button>
            );
          })}

        </div>

        {/* TRADINGVIEW RATING */}

        <div
          id={analysisId}
          className="min-h-[175px] w-full overflow-hidden px-1"
        />

        <div className="border-t border-white/10 px-4 py-3">

          <p className="text-[10px] leading-6 text-gray-500">
            {isArabic
              ? "يعرض المؤشر تقييماً فنياً آلياً اعتماداً على مجموعة من المؤشرات والمتوسطات المتحركة. قد تتغير الإشارة مع حركة السعر، ولا تمثل توصية مضمونة."
              : "This automated technical rating uses multiple indicators and moving averages. Signals can change with price movements and are not guaranteed recommendations."}
          </p>

        </div>

      </div>

    </div>
  );
}
