
"use client";

import { useState } from "react";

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
  const isArabic = locale === "ar";

  const widgetUrl =
    `https://ssltools.investing.com/technical_summary.php?pairs=${encodeURIComponent(pairId)}&curr-name-color=%23D7B65F&fields=5m,15m,1h,1d&force_lang=1`;

  return (
    <div className="border-t border-[#D7B65F]/15 bg-[#080808] px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] text-gray-500">
            {isArabic ? "قراءة فنية من Investing.com" : "Investing.com Technical Summary"}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#D7B65F]">
            {pairName}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          className="flex shrink-0 items-center gap-2 rounded-md border border-[#D7B65F]/50 px-3 py-2 text-[11px] font-medium text-[#D7B65F] transition hover:bg-[#D7B65F]/10"
        >
          <span>{isArabic ? "التوصية الفنية" : "Technical Rating"}</span>
          <span>{isOpen ? "−" : "+"}</span>
        </button>
      </div>

      {isOpen && (
        <div className="mt-3 overflow-hidden rounded-lg border border-[#D7B65F]/20 bg-black">
          <div className="flex items-center justify-between border-b border-[#D7B65F]/15 px-3 py-2">
            <span className="text-xs font-semibold text-[#D7B65F]">
              {isArabic ? `تحليل ${pairName}` : `${pairName} Analysis`}
            </span>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-lg leading-none text-gray-400 hover:text-white"
              aria-label={isArabic ? "إغلاق" : "Close"}
            >
              ×
            </button>
          </div>

          <div className="w-full overflow-x-auto">
            <iframe
              title={`Investing.com Technical Summary ${pairName}`}
              src={widgetUrl}
              width="100%"
              height="274"
              frameBorder="0"
              scrolling="no"
              allowTransparency
              marginWidth={0}
              marginHeight={0}
              className="block min-w-[320px] w-full border-0"
            />
          </div>

          <div className="border-t border-[#D7B65F]/15 px-3 py-2 text-center">
            <a
              href="https://www.investing.com/"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-[10px] text-gray-500 hover:text-[#D7B65F]"
            >
              Investing.com
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
