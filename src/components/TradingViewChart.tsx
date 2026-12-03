
"use client";

import { useEffect, useId, useRef } from "react";

type TradingViewChartProps = {
  symbol: string;
  interval?: string;
  locale?: string;
  height?: number;
};

export default function TradingViewChart({
  symbol,
  interval = "D",
  locale = "en",
  height = 400,
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const containerId = `tradingview-${generatedId.replace(/:/g, "")}`;

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    host.innerHTML = "";

    const widgetContainer = document.createElement("div");
    widgetContainer.id = containerId;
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
      locale: locale === "ar" ? "ar_AE" : "en",
      allow_symbol_change: true,
      calendar: false,
      support_host: "https://www.tradingview.com",
    });

    host.appendChild(script);

    return () => {
      host.innerHTML = "";
    };
  }, [symbol, interval, locale, height, containerId]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden bg-[#050505]"
      style={{ minHeight: height }}
    />
  );
}
