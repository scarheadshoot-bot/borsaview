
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
};

type Props = {
  locale: string;
};

function getEventInfo(title: string, isArabic: boolean) {
  const value = title.toLowerCase();

  if (value.includes("consumer price") || value.includes("cpi")) {
    return {
      title: isArabic ? "مؤشر أسعار المستهلكين" : "Consumer Price Index",
      description: isArabic
        ? "يقيس تغير أسعار السلع والخدمات التي يشتريها الناس. نستخدمه لمعرفة ما إذا كانت تكاليف المعيشة ترتفع أم تنخفض."
        : "Measures changes in the prices of goods and services people buy. It helps track inflation.",
      impact: isArabic
        ? "إذا كان التضخم أعلى من المتوقع، فقد ترتفع توقعات الفائدة، مما قد يدعم الدولار ويضغط على الذهب. وإذا كان أقل، فقد يحدث العكس."
        : "Higher-than-expected inflation may increase interest-rate expectations, potentially supporting the Dollar and weighing on Gold. Lower inflation may have the opposite effect.",
    };
  }

  if (
    value.includes("nonfarm") ||
    value.includes("non-farm") ||
    value.includes("payroll")
  ) {
    return {
      title: isArabic ? "بيانات الوظائف الأمريكية" : "US Employment Data",
      description: isArabic
        ? "توضح عدد الوظائف الجديدة التي أضافها الاقتصاد الأمريكي خارج القطاع الزراعي."
        : "Shows how many new jobs were added to the US economy outside agriculture.",
      impact: isArabic
        ? "زيادة الوظائف بشكل أكبر من المتوقع قد تدعم الدولار إذا عززت توقعات الفائدة. أما ضعف التوظيف فقد يضغط عليه. وقد ينعكس ذلك على الذهب."
        : "Stronger-than-expected job growth may support the Dollar if it raises rate expectations. Weaker data may pressure it, with possible effects on Gold.",
    };
  }

  if (value.includes("unemployment")) {
    return {
      title: isArabic ? "معدل البطالة" : "Unemployment Rate",
      description: isArabic
        ? "يوضح نسبة الأشخاص القادرين على العمل والباحثين عنه دون أن يجدوا وظيفة."
        : "Shows the share of the workforce looking for work but unable to find a job.",
      impact: isArabic
        ? "ارتفاع البطالة قد يشير إلى ضعف سوق العمل ويضغط على الدولار أحياناً. انخفاضها قد يشير إلى قوة سوق العمل. لكن التأثير يعتمد على بقية البيانات."
        : "Rising unemployment can signal a weaker labor market and sometimes weigh on the Dollar. Falling unemployment may signal strength. Other data also matters.",
    };
  }

  if (
    value.includes("federal funds") ||
    value.includes("fed interest") ||
    value.includes("fed rate")
  ) {
    return {
      title: isArabic ? "قرار الفائدة الأمريكية" : "US Interest Rate Decision",
      description: isArabic
        ? "يعلن الاحتياطي الفيدرالي مستوى الفائدة في الولايات المتحدة، وهي تكلفة الاقتراض الأساسية التي تؤثر في الاقتصاد."
        : "The Federal Reserve announces the US interest rate, which influences borrowing costs across the economy.",
      impact: isArabic
        ? "رفع الفائدة أو الإشارة إلى بقائها مرتفعة قد يدعم الدولار ويضغط على الذهب أحياناً. خفضها أو توقع خفضها قد يؤدي إلى تأثير معاكس."
        : "Higher rates or signals that rates will stay high may support the Dollar and sometimes weigh on Gold. Rate cuts may have the opposite effect.",
    };
  }

  if (value.includes("fomc")) {
    return {
      title: isArabic ? "اجتماع الاحتياطي الفيدرالي" : "Federal Reserve Meeting",
      description: isArabic
        ? "اجتماع يناقش فيه المسؤولون الأمريكيون الاقتصاد والتضخم وأسعار الفائدة."
        : "A meeting where US policymakers discuss the economy, inflation and interest rates.",
      impact: isArabic
        ? "إذا أشار البيان إلى تشدد السياسة النقدية، فقد يستفيد الدولار ويتعرض الذهب للضغط. أما الإشارات الأكثر مرونة فقد تؤثر بالعكس."
        : "A more restrictive policy tone may support the Dollar and weigh on Gold. A more accommodative tone may have the opposite effect.",
    };
  }

  if (value.includes("gross domestic product") || value.includes("gdp")) {
    return {
      title: isArabic ? "الناتج المحلي الإجمالي" : "Gross Domestic Product",
      description: isArabic
        ? "يقيس قيمة السلع والخدمات التي ينتجها الاقتصاد، ويساعدنا على فهم ما إذا كان الاقتصاد ينمو أم يتباطأ."
        : "Measures the value of goods and services produced by an economy and helps show whether it is growing or slowing.",
      impact: isArabic
        ? "نمو أقوى من المتوقع قد يدعم عملة الدولة إذا عزز الثقة بالاقتصاد. أما النمو الضعيف فقد يضغط عليها. التأثير ليس مضموناً."
        : "Stronger-than-expected growth may support a country's currency. Weaker growth may weigh on it. The reaction is not guaranteed.",
    };
  }

  if (value.includes("producer price") || value.includes("ppi")) {
    return {
      title: isArabic ? "مؤشر أسعار المنتجين" : "Producer Price Index",
      description: isArabic
        ? "يتابع تغير الأسعار التي يحصل عليها المنتجون، وقد يعطي مؤشراً مبكراً عن ضغوط التضخم."
        : "Tracks price changes received by producers and can provide clues about inflation pressures.",
      impact: isArabic
        ? "ارتفاع الأسعار أكثر من المتوقع قد يزيد مخاوف التضخم ويدعم توقعات الفائدة، مما قد يدعم الدولار ويضغط على الذهب."
        : "Higher-than-expected producer prices may increase inflation concerns and rate expectations, potentially supporting the Dollar and weighing on Gold.",
    };
  }

  if (value.includes("ecb")) {
    return {
      title: isArabic ? "قرار البنك المركزي الأوروبي" : "European Central Bank Decision",
      description: isArabic
        ? "يعلن البنك المركزي الأوروبي قراراته بشأن الفائدة والسياسة النقدية في منطقة اليورو."
        : "The European Central Bank announces its interest-rate and monetary-policy decisions.",
      impact: isArabic
        ? "رفع الفائدة أو التوجه نحو سياسة أكثر تشدداً قد يدعم اليورو. أما خفض الفائدة أو التوجه الأكثر مرونة فقد يضغط عليه مقابل الدولار."
        : "Higher rates or a more restrictive stance may support the Euro. Rate cuts or a more accommodative stance may weigh on it against the Dollar.",
    };
  }

  if (value.includes("boe") || value.includes("bank of england")) {
    return {
      title: isArabic ? "قرار بنك إنجلترا" : "Bank of England Decision",
      description: isArabic
        ? "يعلن البنك المركزي البريطاني قرارات الفائدة والسياسة النقدية في المملكة المتحدة."
        : "The Bank of England announces interest-rate and monetary-policy decisions in the UK.",
      impact: isArabic
        ? "التوجه نحو فائدة أعلى قد يدعم الجنيه الإسترليني، بينما خفض الفائدة قد يضغط عليه مقابل الدولار. وتبقى النتيجة مرتبطة بتوقعات السوق."
        : "Expectations of higher rates may support Sterling, while rate cuts may weigh on it against the Dollar. Market expectations also matter.",
    };
  }

  return {
    title,
    description: isArabic
      ? "هذا بيان اقتصادي مجدول يصدر في موعد محدد، ويقدم معلومات عن حالة الاقتصاد."
      : "This is a scheduled economic release providing information about the state of the economy.",
    impact: isArabic
      ? "قد يؤثر هذا الخبر في العملة المرتبطة به والأسواق الأخرى. لا يمكن تحديد اتجاه التأثير دون معرفة تفاصيل البيانات ومقارنتها بتوقعات السوق."
      : "This release may affect its related currency and other markets. Its direction cannot be determined without reviewing the figures and market expectations.",
  };
}

function formatCountdown(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (number: number) => String(number).padStart(2, "0");

  if (days > 0) {
    return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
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

        const data = (await response.json()) as CalendarResponse;

        if (
          !Array.isArray(data.events) ||
          !Number(data.server_time)
        ) {
          throw new Error("Invalid calendar response");
        }

        if (cancelled) return;

        const serverMs = Number(data.server_time) * 1000;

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

      setClockNow(
        clock.serverMs +
          (performance.now() - clock.performanceMs)
      );
    }, 1000);

    return () => {
      cancelled = true;
      window.clearInterval(refreshTimer);
      window.clearInterval(countdownTimer);
    };
  }, []);

  const visibleEvents = events
    .filter((event) => event.ts * 1000 >= clockNow - 2 * 60 * 60 * 1000)
    .sort((a, b) => a.ts - b.ts)
    .slice(0, 12);

  const labels = {
    heading: isArabic ? "مواعيد الأخبار الاقتصادية" : "Economic Calendar",
    subtitle: isArabic
      ? "تابع أهم البيانات الاقتصادية وافهم معناها وتأثيرها المحتمل"
      : "Follow important economic releases, their meaning and possible effects",
    loading: isArabic ? "جاري تحميل المواعيد..." : "Loading events...",
    error: isArabic
      ? "تعذر تحميل التقويم حالياً. حاول لاحقاً."
      : "Unable to load the calendar. Try again later.",
    empty: isArabic
      ? "لا توجد أحداث متاحة حالياً."
      : "No events are currently available.",
    high: isArabic ? "تأثير مرتفع" : "High impact",
    medium: isArabic ? "تأثير متوسط" : "Medium impact",
    countdown: isArabic ? "الوقت المتبقي" : "Time remaining",
    released: isArabic ? "موعد الإصدار" : "Release time",
    waiting: isArabic ? "صدر موعد الخبر — بانتظار النتيجة" : "Release time passed — awaiting result",
    actual: isArabic ? "النتيجة الفعلية" : "Actual result",
    forecast: isArabic ? "المتوقع" : "Forecast",
    previous: isArabic ? "السابق" : "Previous",
    timeNote: isArabic
      ? "المواعيد حسب التوقيت المحلي لجهازك."
      : "Times follow your device's local timezone.",
    attribution: isArabic
      ? "مصدر التقويم: ShowMyTrades"
      : "Calendar source: ShowMyTrades",
    tentative: isArabic ? "موعد مبدئي" : "Tentative time",
    moved: isArabic ? "تم تعديل الموعد" : "Schedule changed",
    explanation: isArabic ? "ما معنى هذا الخبر؟" : "What does this event mean?",
    impact: isArabic ? "ما تأثيره المحتمل؟" : "What could its impact be?",
    disclaimer: isArabic
      ? "هذه سيناريوهات تعليمية محتملة وليست توقعات مؤكدة أو توصيات تداول."
      : "These are educational possibilities, not certain forecasts or trading recommendations.",
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="rounded-2xl border border-[#D7B65F]/30 bg-[#090909] p-5 md:p-8"
    >
      <div className="mb-7 flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#D7B65F]">
            BORSAVIEW / ECONOMIC EVENTS
          </p>

          <h2 className="text-2xl font-bold text-white md:text-3xl">
            {labels.heading}
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-400">
            {labels.subtitle}
          </p>
        </div>

        <div className="rounded-lg border border-[#D7B65F]/30 px-4 py-2 text-xs text-[#D7B65F]">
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
        <div className="space-y-5">
          {visibleEvents.map((event, index) => {
            const eventTime = event.ts * 1000;
            const isReleased = eventTime <= clockNow;
            const info = getEventInfo(event.title, isArabic);
            const isHigh = event.impact.toLowerCase() === "high";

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
                className="overflow-hidden rounded-xl border border-[#D7B65F]/20 bg-[#111111] transition hover:border-[#D7B65F]/50"
              >
                <div className="p-4 md:p-5">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-[#D7B65F]/30 bg-[#D7B65F]/10 px-3 py-1 text-xs font-bold text-[#D7B65F]">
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

                      <h3 className="text-lg font-bold leading-8 text-[#D7B65F]">
                        {info.title}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        {labels.released}: {formatEventDate(event.ts, locale)}
                      </p>
                    </div>

                    <div className="min-w-full rounded-lg border border-[#D7B65F]/20 bg-black/50 p-4 text-center lg:min-w-[230px]">
                      {!isReleased ? (
                        <>
                          <p className="mb-2 text-xs text-gray-400">
                            {labels.countdown}
                          </p>

                          <p
                            dir="ltr"
                            className="font-mono text-2xl font-bold tabular-nums tracking-wider text-[#D7B65F]"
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
                            className="text-2xl font-bold tabular-nums text-[#D7B65F]"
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

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                      <p className="mb-2 text-xs text-gray-500">
                        {labels.forecast}
                      </p>
                      <p className="text-sm font-semibold text-gray-200">
                        {event.forecast || "—"}
                      </p>
                    </div>

                    <div className="rounded-lg border border-white/5 bg-white/[0.03] p-3">
                      <p className="mb-2 text-xs text-gray-500">
                        {labels.previous}
                      </p>
                      <p className="text-sm font-semibold text-gray-200">
                        {event.previous || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SIMPLE EXPLANATION */}

                <div className="border-t border-white/10 bg-[#15130E] p-4 md:p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D7B65F]/40 text-xs font-bold text-[#D7B65F]">
                      ?
                    </span>

                    <h4 className="font-bold text-white">
                      {labels.explanation}
                    </h4>
                  </div>

                  <p className="text-sm leading-8 text-gray-300">
                    {info.description}
                  </p>

                  <div className="mt-5 border-t border-[#D7B65F]/15 pt-4">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D7B65F]/40 text-xs text-[#D7B65F]">
                        ↗
                      </span>

                      <h4 className="font-bold text-[#D7B65F]">
                        {labels.impact}
                      </h4>
                    </div>

                    <p className="text-sm leading-8 text-gray-300">
                      {info.impact}
                    </p>
                  </div>

                  <p className="mt-4 text-[11px] leading-6 text-gray-500">
                    {labels.disclaimer}
                  </p>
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
          className="text-[#D7B65F] transition hover:text-[#E8D095]"
        >
          {labels.attribution}
        </a>
      </div>
    </section>
  );
}
