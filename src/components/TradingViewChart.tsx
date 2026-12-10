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
  height = 320,
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const containerId = `tv-chart-${generatedId.replace(/:/g, "")}`;

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    host.innerHTML = "";

    const container = document.createElement("div");
    container.id = containerId;
    container.className = "tradingview-widget-container";
    container.style.width = "100%";
    container.style.height = `${height}px`;

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "100%";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.async = true;

    script.textContent = JSON.stringify({
      autosize: true,
      symbol,
      interval,
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: locale === "ar" ? "ar_AE" : "en",
      allow_symbol_change: false,
      calendar: false,
      details: false,
      hotlist: false,
      hide_side_toolbar: true,
      hide_top_toolbar: false,
      hide_legend: false,
      hide_volume: false,
      save_image: false,
      withdateranges: false,
      backgroundColor: "#050505",
      gridColor: "rgba(215, 182, 95, 0.06)",
      support_host: "https://www.tradingview.com",
    });

    container.appendChild(widget);
    container.appendChild(script);
    host.appendChild(container);

    return () => {
      host.innerHTML = "";
    };
  }, [symbol, interval, locale, height, containerId]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden bg-[#050505]"
      style={{ height }}
    />
  );
}
