
"use client";

import { useState } from "react";

export default function TechnicalAnalysisWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const widgetUrl =
    "https://ssltools.investing.com/technical_summary.php?pairs=1,2,3,5,8830,8836&curr-name-color=%230059B0&fields=5m,15m,1h,1d&force_lang=1";

  return (
    <section className="w-full">
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 rounded-lg border border-[#b89445]/50 bg-[#090909] px-3 py-2 text-xs text-[#d6b66b] transition hover:border-[#e2c477] hover:bg-[#b89445]/10"
      >
        <span className="text-base">◈</span>

        <span>
          التحليل الفني والتوصيات
        </span>

        <span className="text-gray-400">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="mt-3 w-full overflow-hidden rounded-xl border border-[#b89445]/30 bg-[#080808]">
          <div className="flex items-center justify-between border-b border-[#b89445]/20 px-3 py-2">
            <div>
              <p className="text-sm font-semibold text-[#d6b66b]">
                التوصيات الفنية للسوق
              </p>
              <p className="mt-1 text-[10px] text-gray-500">
                البيانات والتحليلات من Investing.com
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="إغلاق المؤشر"
              className="text-xl text-gray-400 hover:text-white"
            >
              ×
            </button>
          </div>

          <div className="w-full overflow-x-auto">
            <iframe
              title="Investing.com Technical Summary"
              src={widgetUrl}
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

          <div className="border-t border-[#b89445]/20 px-3 py-2 text-center">
            <a
              href="https://www.investing.com/"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-[10px] text-gray-400 hover:text-[#d6b66b]"
            >
              Technical Analysis powered by Investing.com
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
