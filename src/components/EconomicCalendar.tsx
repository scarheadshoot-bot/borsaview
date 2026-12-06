"use client";

import { useEffect, useRef, useState } from "react";

type EconomicEvent = {
  id?: string | number;
  ts: number;
  time?: string;
  currency: string;
  impact: string;
  title: string;
  forecast?: string | null;
  previous?: string | null;
  actual?: string | null;
  status?: string;
  moved_from?: string | null;
};

type CalendarResponse = {
  server_time?: number;
  events?: EconomicEvent[];
  attribution?: string;
};

type Props = {
  locale: string;
};

function translateTitle(title: string) {
  const value = title.toLowerCase();

  if (value.includes("consumer price") || value.includes("cpi")) {
    return {
      title: "مؤشر أسعار المستهلكين",
      description: "يقيس التغير في أسعار السلع والخدمات التي يشتريها المستهلكون، ويُستخدم لمتابعة التضخم.",
    };
  }

  if (
    value.includes("nonfarm") ||
    value.includes("non-farm") ||
    value.includes("payroll")
  ) {
    return {
      title: "بيانات الوظائف الأمريكية",
      description: "تعرض التغير في عدد الوظائف خارج القطاع الزراعي في الولايات المتحدة.",
    };
  }

  if (value.includes("unemployment")) {
    return {
      title: "معدل البطالة",
      description: "يوضح نسبة الأشخاص الباحثين عن عمل من إجمالي القوى العاملة.",
    };
  }

  if (
    value.includes("federal funds") ||
    value.includes("fed interest") ||
    value.includes("fed rate")
  ) {
    return {
      title: "قرار الفائدة الأمريكية",
      description: "إعلان متعلق بمستوى أسعار الفائدة في الولايات المتحدة.",
    };
  }

  if (value.includes("fomc")) {
    return {
      title: "اجتماع الاحتياطي الفيدرالي",
      description: "اجتماع يناقش السياسة النقدية والظروف الاقتصادية الأمريكية.",
    };
  }

  if (value.includes("gross domestic product") || value.includes("gdp")) {
    return {
      title: "الناتج المحلي الإجمالي",
      description: "يقيس القيمة الإجمالية للسلع والخدمات المنتجة داخل الاقتصاد.",
    };
  }

  if (value.includes("producer price") || value.includes("ppi")) {
    return {
      title: "مؤشر أسعار المنتجين",
      description: "يتابع التغير في الأسعار التي يحصل عليها المنتجون مقابل السلع والخدمات.",
    };
  }

  if (value.includes("ecb")) {
    return {
      title: "قرار البنك المركزي الأوروبي",
      description: "إعلان متعلق بالسياسة النقدية وأسعار الفائدة في منطقة اليورو.",
    };
  }

  if (value.includes("boe") || value.includes("bank of england")) {
    return {
      title: "قرار بنك إنجلترا",
      description: "إعلان متعلق بالسياسة النقدية وأسعار الفائدة في المملكة المتحدة.",
    };
  }

  return {
    title,
    description: "بيان اقتصادي مجدول. يمكنك متابعة تفاصيله ونتائجه عند صدورها.",
  };
}

function formatCountdown(milliseconds: number) {
  const totalSeconds = Math.max(
    0,
    Math.floor(milliseconds / 1000)
  );

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (number: number) =>
    String(number).padStart(2, "0");

  if (days > 0) {
    return `${days} يوم ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function formatEventDate(timestamp: number, locale: string) {
  return new Date(timestamp * 1000).toLocaleString(
    locale === "ar" ? "ar" : "en-GB",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  );
}

export default function EconomicCalendar({ locale }: Props) {
  const [events, setEvents] = useState<EconomicEvent[]>([]);
  const [clockNow, setClockNow] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const clockRef = useRef({
    serverMs: 0,
    performanceMs: 0,
  });

  const isArabic = locale === "ar";

  useEffect(() => {
    let cancelled = false;

    async function loadCalendar() {
      try {
        const response = await fetch("/api/economic-calendar", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Calendar request failed");
        }

        const data =
          (await response.json()) as CalendarResponse;

        if (cancelled) return;

        const serverTime = Number(data.server_time);

        if (!Array.isArray(data.events) || !serverTime) {
          throw new Error("Invalid calendar response");
        }

        const serverMs = serverTime * 1000;

        clockRef.current = {
          serverMs,
          performanceMs: performance.now(),
        };

        setClockNow(serverMs);
        setEvents(data.events);
        setError(false);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    loadCalendar();

    const refreshTimer = window.setInterval(
      loadCalendar,
      15 * 60 * 1000
    );

    const countdownTimer = window.setInterval(() => {
      const clock = clockRef.current;

      if (!clock.serverMs) return;

      const updatedTime =
        clock.serverMs +
        (performance.now() - clock.performanceMs);

      setClockNow(updatedTime);
    }, 1000);

    return () => {
      cancelled = true;
      window.clearInterval(refreshTimer);
      window.clearInterval(countdownTimer);
    };
  }, []);

  const visibleEvents = events
    .filter((event) => {
      const eventTime = event.ts * 1000;

      // إبقاء الأحداث التي صدرت حديثاً لإظهار نتائجها
      return eventTime >= clockNow - 2 * 60 * 60 * 1000;
    })
    .sort((a, b) => a.ts - b.ts)
    .slice(0, 12);

  const labels = {
    heading: isArabic ? "مواعيد الأخبار الاقتصادية" : "Economic Calendar",
    subtitle: isArabic
      ? "تابع أهم البيانات الاقتصادية ومواعيد صدورها"
      : "Follow important economic releases and their scheduled times",
    loading: isArabic ? "جاري تحميل المواعيد..." : "Loading events...",
    error: isArabic
      ? "تعذر تحميل التقويم حالياً. حاول تحديث الصفحة لاحقاً."
      : "Unable to load the calendar. Please try again later.",
    empty: isArabic
      ? "لا توجد أحداث قادمة ضمن البيانات المتاحة حالياً."
      : "No upcoming events are currently available.",
    high: isArabic ? "تأثير مرتفع" : "High impact",
    medium: isArabic ? "تأثير متوسط" : "Medium impact",
    countdown: isArabic ? "الوقت المتبقي" : "Time remaining",
    released: isArabic ? "موعد الإصدار" : "Release time",
    waiting: isArabic ? "صدر الموعد — بانتظار النتيجة" : "Release time passed — awaiting result",
    actual: isArabic ? "النتيجة الفعلية" : "Actual",
    forecast: isArabic ? "المتوقع" : "Forecast",
    previous: isArabic ? "السابق" : "Previous",
    timeNote: isArabic
      ? "المواعيد معروضة حسب التوقيت المحلي لجهازك."
      : "Times are displayed in your device's local timezone.",
    attribution: isArabic
      ? "مصدر التقويم: ShowMyTrades"
      : "Calendar source: ShowMyTrades",
    tentative: isArabic ? "موعد مبدئي" : "Tentative time",
    moved: isArabic ? "تم تعديل الموعد" : "Schedule changed",
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="my-14 rounded-2xl border border-[#b8954b]/30 bg-[#0b0b0b] p-5 md:p-8"
    >
      <div className="mb-7 flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#c6a45c]">
            BORSAVIEW / ECONOMIC EVENTS
          </p>

          <h2 className="text-2xl font-bold text-white md:text-3xl">
            {labels.heading}
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-400">
            {labels.subtitle}
          </p>
        </div>

        <div className="rounded-lg border border-[#b8954b]/30 px-4 py-2 text-xs text-[#d2b66f]">
          USD / EUR / GBP
        </div>
      </div>

      {loading && (
        <div className="py-12 text-center text-sm text-gray-400">
          {labels.loading}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-5 text-center text-sm text-red-300">
          {labels.error}
        </div>
      )}

      {!loading && !error && visibleEvents.length === 0 && (
        <div className="py-12 text-center text-sm text-gray-400">
          {labels.empty}
        </div>
      )}

      {!loading && !error && visibleEvents.length > 0 && (
        <div className="space-y-4">
          {visibleEvents.map((event, index) => {
            const eventTime = event.ts * 1000;
            const isReleased = eventTime <= clockNow;
            const translated = translateTitle(event.title);

            const impact = event.impact.toLowerCase();
            const isHigh = impact === "high";

            const hasActual =
              event.actual !== null &&
              event.actual !== undefined &&
              String(event.actual).trim() !== "";

            const isTentative =
              event.status?.toLowerCase() === "tentative";

            const hasMoved = Boolean(event.moved_from);

            return (
              <article
                key={event.id ?? `${event.ts}-${index}`}
                className="rounded-xl border border-white/10 bg-[#111111] p-4 transition-colors hover:border-[#b8954b]/40 md:p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#b8954b]/30 bg-[#b8954b]/10 px-3 py-1 text-xs font-bold text-[#d6b96c]">
                        {event.currency}
                      </span>

                      <span
                        className={`rounded-md px-3 py-1 text-xs ${
                          isHigh
                            ? "border border-red-900/60 bg-red-950/30 text-red-300"
                            : "border border-yellow-900/60 bg-yellow-950/20 text-yellow-200"
                        }`}
                      >
                        {isHigh ? labels.high : labels.medium}
                      </span>

                      {isTentative && (
                        <span className="text-xs text-gray-400">
                          {labels.tentative}
                        </span>
                      )}

                      {hasMoved && (
                        <span className="text-xs text-orange-300">
                          {labels.moved}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold leading-8 text-white">
                      {translated.title}
                    </h3>

                    <p className="mt-1 text-sm leading-7 text-gray-400">
                      {translated.description}
                    </p>

                    <p className="mt-3 text-xs text-gray-500">
                      {labels.released}:{" "}
                      {formatEventDate(event.ts, locale)}
                    </p>
                  </div>

                  <div className="min-w-full rounded-lg border border-[#b8954b]/20 bg-black/40 p-4 text-center lg:min-w-[230px]">
                    {!isReleased ? (
                      <>
                        <p className="mb-2 text-xs text-gray-400">
                          {labels.countdown}
                        </p>

                        <p
                          dir="ltr"
                          className="font-mono text-2xl font-bold tabular-nums tracking-wider text-[#d6b96c]"
                        >
                          {formatCountdown(eventTime - clockNow)}
                        </p>
                      </>
                    ) : hasActual ? (
                      <>
                        <p className="mb-2 text-xs text-gray-400">
                          {labels.actual}
                        </p>

                        <p
                          dir="ltr"
                          className="text-2xl font-bold tabular-nums text-[#d6b96c]"
                        >
                          {event.actual}
                        </p>
                      </>
                    ) : (
                      <p className="text-sm leading-7 text-gray-300">
                        {labels.waiting}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-white/[0.03] p-3">
                    <p className="mb-1 text-xs text-gray-500">
                      {labels.forecast}
                    </p>
                    <p className="text-sm font-semibold text-gray-200">
                      {event.forecast || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white/[0.03] p-3">
                    <p className="mb-1 text-xs text-gray-500">
                      {labels.previous}
                    </p>
                    <p className="text-sm font-semibold text-gray-200">
                      {event.previous || "—"}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-gray-500 md:flex-row md:items-center md:justify-between">
        <p>{labels.timeNote}</p>

        <a
          href="https://showmytrades.com/tools/economic-calendar"
          target="_blank"
          rel="noreferrer"
          className="text-[#c6a45c] transition hover:text-[#e4ca85]"
        >
          {labels.attribution}
        </a>
      </div>
    </section>
  );
}
