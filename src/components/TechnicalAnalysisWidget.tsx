"use client";

import { useEffect, useId, useRef } from "react";

type Props = {
  symbol: string;
  locale?: string;
};

export default function TechnicalAnalysisWidget({
  symbol,
  locale = "en",
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const containerId = `tv-analysis-${generatedId.replace(/:/g, "")}`;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    host.innerHTML = "";

    const container = document.createElement("div");
    container.id = containerId;
    container.className = "tradingview-widget-container";
    container.style.width = "100%";
    container.style.height = "260px";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "100%";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.async = true;

    script.textContent = JSON.stringify({
      colorTheme: "dark",
      displayMode: "single",
      isTransparent: true,
      locale: locale === "ar" ? "ar_AE" : "en",
      interval: "1h",
      disableInterval: false,
      width: "100%",
      height: 260,
      symbol,
      showIntervalTabs: true,
    });

    container.appendChild(widget);
    container.appendChild(script);
    host.appendChild(container);

    return () => {
      host.innerHTML = "";
    };
  }, [symbol, locale, containerId]);

  return (
    <div
      ref={hostRef}
      className="w-full overflow-hidden bg-transparent"
      style={{ minHeight: 260 }}
    />
  );
}
