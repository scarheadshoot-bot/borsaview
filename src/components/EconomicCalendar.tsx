
"use client";

import { useEffect, useState } from "react";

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

type Props = {
  locale: string;
};

type ArchivedEvent = EconomicEvent & {
  archivedAt: number;
};

const ARCHIVE_KEY = "borsaview-gold-calendar-archive-v1";
const ARCHIVE_DAYS = 90;

function toMilliseconds(value: number) {
  return value < 1000000000000 ? value * 1000 : value;
}

function eventKey(event: EconomicEvent) {
  return String(event.id ?? `${event.ts}-${event.title}`);
}

// نعرض الأحداث الأمريكية المهمة للذهب فقط
function isGoldRelevant(title: string) {
  const name = title.toLowerCase();

  const keywords = [
    "nonfarm",
    "non-farm",
    "payroll",
    "employment change",
    "unemployment",
    "jobless claims",
    "initial claims",
    "continuing claims",
    "consumer price",
    "cpi",
    "inflation",
    "producer price",
    "ppi",
    "pce",
    "personal consumption",
    "fomc",
    "federal reserve",
    "fed rate",
    "federal funds",
    "interest rate decision",
    "interest rate",
    "powell",
    "gdp",
    "gross domestic",
    "retail sales",
    "average hourly earnings",
    "average earnings",
    "wage",
    "ism manufacturing",
    "ism services",
    "pmi",
    "consumer confidence",
    "consumer sentiment",
    "industrial production",
    "durable goods",
    "jolts",
    "job openings",
  ];

  return keywords.some((keyword) => name.includes(keyword));
}

function getEventInfo(title: string, isArabic: boolean) {
  const name = title.toLowerCase();

  const descriptions: {
    keys: string[];
    ar: string;
    en: string;
  }[] = [
    {
      keys: ["nonfarm", "non-farm", "payroll", "employment change"],
      ar: "تقرير يقيس عدد الوظائف الجديدة في الولايات المتحدة، ويساعد على معرفة قوة سوق العمل.",
      en: "Measures new jobs added in the United States and helps assess labor-market strength.",
    },
    {
      keys: ["unemployment", "jobless claims", "initial claims", "continuing claims"],
      ar: "يقيس حالة البطالة وطلبات إعانة العاطلين، ويعطي مؤشراً عن قوة سوق العمل الأمريكي.",
      en: "Measures unemployment conditions and jobless claims, indicating the health of the US labor market.",
    },
    {
      keys: ["consumer price", "cpi", "inflation"],
      ar: "يقيس تغير أسعار السلع والخدمات، ويساعد على معرفة اتجاه التضخم في الولايات المتحدة.",
      en: "Measures changes in consumer prices and helps track US inflation.",
    },
    {
      keys: ["producer price", "ppi"],
      ar: "يقيس تغير الأسعار التي يحصل عليها المنتجون، وقد يكشف عن ضغوط التضخم.",
      en: "Measures prices received by producers and can reveal inflationary pressure.",
    },
    {
      keys: ["pce", "personal consumption"],
      ar: "مؤشر مهم للتضخم يعتمد عليه الاحتياطي الفيدرالي في تقييم تغير الأسعار.",
      en: "An important inflation measure used by the Federal Reserve.",
    },
    {
      keys: ["fomc", "federal reserve", "fed rate", "federal funds", "interest rate"],
      ar: "قرار أو اجتماع للاحتياطي الفيدرالي بشأن الفائدة والسياسة النقدية الأمريكية.",
      en: "A Federal Reserve decision or meeting about US interest rates and monetary policy.",
    },
    {
      keys: ["powell"],
      ar: "تصريحات رئيس الاحتياطي الفيدرالي، وقد تؤثر في توقعات الفائدة والدولار والذهب.",
      en: "Remarks by the Federal Reserve Chair that may affect rate expectations, the dollar and gold.",
    },
    {
      keys: ["gdp", "gross domestic"],
      ar: "يقيس نمو الاقتصاد الأمريكي من خلال قيمة السلع والخدمات المنتجة.",
      en: "Measures US economic growth through the value of goods and services produced.",
    },
    {
      keys: ["retail sales"],
      ar: "يقيس مبيعات المتاجر ويعطي فكرة عن إنفاق المستهلكين في الولايات المتحدة.",
      en: "Measures retail sales and provides insight into US consumer spending.",
    },
    {
      keys: ["average hourly earnings", "average earnings", "wage"],
      ar: "يقيس تغير أجور العاملين، ويساعد على فهم ضغوط التضخم في سوق العمل.",
      en: "Measures changes in workers' earnings and helps assess wage-related inflation pressure.",
    },
    {
      keys: ["ism manufacturing", "ism services", "pmi"],
      ar: "استطلاع يقيس نشاط الشركات والطلبات والإنتاج. يساعد على فهم قوة الاقتصاد.",
      en: "A survey measuring business activity, orders and production.",
    },
    {
      keys: ["consumer confidence", "consumer sentiment"],
      ar: "يقيس مدى تفاؤل المستهلكين بشأن الاقتصاد والوظائف ووضعهم المالي.",
      en: "Measures consumers' confidence in the economy, jobs and their finances.",
    },
    {
      keys: ["industrial production"],
      ar: "يقيس حجم الإنتاج الصناعي الأمريكي ويساعد على تقييم النشاط الاقتصادي.",
      en: "Measures US industrial output and helps assess economic activity.",
    },
    {
      keys: ["durable goods"],
      ar: "يقيس طلبات السلع المعمرة مثل المعدات والسيارات، ويعطي مؤشراً عن نشاط الشركات.",
      en: "Measures orders for durable goods such as equipment and vehicles.",
    },
    {
      keys: ["jolts", "job openings"],
      ar: "يقيس عدد الوظائف الشاغرة في الولايات المتحدة، ويعطي فكرة عن الطلب على العمالة.",
      en: "Measures US job openings and provides insight into labor demand.",
    },
  ];

  const match = descriptions.find((item) =>
    item.keys.some((key) => name.includes(key))
  );

  if (match) {
    return isArabic ? match.ar : match.en;
  }

  return isArabic
    ? "بيان اقتصادي أمريكي قد يؤثر في توقعات الأسواق. راجع النتيجة الفعلية وقارنها بالتوقعات."
    : "A US economic release that may affect market expectations. Compare the actual result with the forecast.";
}

function getSource(title: string) {
  const name = title.toLowerCase();

  if (
    name.includes("fomc") ||
    name.includes("federal reserve") ||
    name.includes("fed rate") ||
    name.includes("powell") ||
    name.includes("interest rate")
  ) {
    return {
      name: "Federal Reserve",
      url: "https://www.federalreserve.gov/monetarypolicy.htm",
    };
  }

  if (
    name.includes("pce") ||
    name.includes("personal consumption") ||
    name.includes("gdp") ||
    name.includes("gross domestic")
  ) {
    return {
      name: "Bureau of Economic Analysis",
      url: "https://www.bea.gov/news/schedule",
    };
  }

  if (
    name.includes("retail sales") ||
    name.includes("durable goods")
  ) {
    return {
      name: "US Census Bureau",
      url: "https://www.census.gov/economic-indicators/",
    };
  }

  return {
    name: "Bureau of Labor Statistics",
    url: "https://www.bls.gov/schedule/",
  };
}

function formatDate(timestamp: number, locale: string) {
  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar" : "en-GB",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(new Date(toMilliseconds(timestamp)));
}

function formatCountdown(milliseconds: number, isArabic: boolean) {
  if (milliseconds <= 0) {
    return isArabic ? "بانتظار النتيجة" : "Awaiting result";
  }

  const total = Math.floor(milliseconds / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  if (days > 0) {
    return isArabic
      ? `${days} يوم و ${hours} ساعة`
      : `${days}d ${hours}h`;
  }

  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(" : ");
}

function getGoldImpact(event: EconomicEvent, isArabic: boolean) {
  const name = event.title.toLowerCase();
  const actual = Number(event.actual);
  const forecast = Number(event.forecast);

  if (
    !event.actual ||
    !event.forecast ||
    !Number.isFinite(actual) ||
    !Number.isFinite(forecast) ||
    actual === forecast
  ) {
    return isArabic
      ? "لا يمكن تحديد اتجاه واضح من هذه البيانات وحدها. راقب رد فعل الدولار وعوائد السندات."
      : "These figures alone do not establish a clear direction. Watch the dollar and bond yields.";
  }

  const higherIsGoldNegative = [
    "cpi",
    "inflation",
    "consumer price",
    "ppi",
    "producer price",
    "pce",
    "payroll",
    "nonfarm",
    "non-farm",
    "employment change",
    "average hourly earnings",
    "average earnings",
    "wage",
    "gdp",
    "retail sales",
    "pmi",
    "job openings",
  ].some((word) => name.includes(word));

  const lowerIsGoldNegative = [
    "unemployment",
    "jobless claims",
    "initial claims",
    "continuing claims",
  ].some((word) => name.includes(word));

  if (!higherIsGoldNegative && !lowerIsGoldNegative) {
    return isArabic
      ? "تختلف قراءة هذا المؤشر حسب تفاصيله وتوقعات الفائدة؛ لا توجد دلالة تلقائية على اتجاه الذهب."
      : "This indicator depends on its details and rate expectations; there is no automatic gold direction.";
  }

  const actualHigher = actual > forecast;

  const potentiallyNegative =
    higherIsGoldNegative ? actualHigher : !actualHigher;

  return potentiallyNegative
    ? isArabic
      ? "النتيجة قد تدعم الدولار وتضغط على الذهب إذا رفعت توقعات الفائدة. راقب تفاعل السوق."
      : "The result may support the dollar and pressure gold if rate expectations rise. Watch the market reaction."
    : isArabic
      ? "النتيجة قد تضعف الدولار وتدعم الذهب إذا خفّضت توقعات الفائدة. راقب تفاعل السوق."
      : "The result may weaken the dollar and support gold if rate expectations fall. Watch the market reaction.";
}

export default function EconomicCalendar({ locale }: Props) {
  const isArabic = locale === "ar";

  const [events, setEvents] = useState<EconomicEvent[]>([]);
  const [archive, setArchive] = useState<ArchivedEvent[]>([]);
  const [activeTab, setActiveTab] = useState<"upcoming" | "archive">(
    "upcoming"
  );
  const [now, setNow] = useState(Date.now());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(ARCHIVE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as ArchivedEvent[];
        const limit = Date.now() - ARCHIVE_DAYS * 86400000;

        const clean = parsed.filter(
          (item) =>
            item.archivedAt >= limit &&
            Boolean(item.actual)
        );

        setArchive(clean);
        localStorage.setItem(ARCHIVE_KEY, JSON.stringify(clean));
      }
    } catch {
      setArchive([]);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadCalendar() {
      try {
        const response = await fetch("/api/economic-calendar", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Calendar unavailable");
        }

        const data = await response.json();

        if (!mounted) return;

        const received: EconomicEvent[] = Array.isArray(data.events)
          ? data.events.filter(
              (event: EconomicEvent) =>
                event &&
                typeof event.ts === "number" &&
                typeof event.title === "string" &&
                event.currency?.toUpperCase() === "USD" &&
                isGoldRelevant(event.title)
            )
          : [];

        setEvents(received);
        setError(false);

        // حفظ الأحداث التي ظهرت نتائجها الفعلية
        const limit = Date.now() - ARCHIVE_DAYS * 86400000;

        setArchive((previous) => {
          const merged = new Map<string, ArchivedEvent>();

          previous.forEach((item) => {
            if (
              item.archivedAt >= limit &&
              item.actual
            ) {
              merged.set(eventKey(item), item);
            }
          });

          received.forEach((event) => {
            if (event.actual) {
              const key = eventKey(event);
              const old = merged.get(key);

              merged.set(key, {
                ...old,
                ...event,
                archivedAt: old?.archivedAt ?? Date.now(),
              });
            }
          });

          const result = Array.from(merged.values()).sort(
            (a, b) => toMilliseconds(b.ts) - toMilliseconds(a.ts)
          );

          try {
            localStorage.setItem(
              ARCHIVE_KEY,
              JSON.stringify(result)
            );
          } catch {
            // يستمر التقويم حتى إذا تعذر التخزين المحلي
          }

          return result;
        });
      } catch {
        if (mounted) setError(true);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadCalendar();

    const refresh = window.setInterval(loadCalendar, 15 * 60 * 1000);

    return () => {
      mounted = false;
      window.clearInterval(refresh);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const upcoming = events
    .filter((event) => toMilliseconds(event.ts) >= now - 2 * 3600000)
    .sort((a, b) => a.ts - b.ts);

  const archiveSorted = [...archive].sort(
    (a, b) => toMilliseconds(b.ts) - toMilliseconds(a.ts)
  );

  const labels = {
    title: isArabic ? "الأخبار الاقتصادية المؤثرة في الذهب" : "Economic Events Affecting Gold",
    subtitle: isArabic
      ? "تابع أهم البيانات الأمريكية التي قد تحرك أسعار الذهب."
      : "Follow key US releases that may move gold prices.",
    upcoming: isArabic ? "الأحداث القادمة" : "Upcoming Events",
    archive: isArabic ? "أرشيف النتائج" : "Results Archive",
    loading: isArabic ? "جارٍ تحميل التقويم..." : "Loading calendar...",
    error: isArabic ? "تعذر تحميل التقويم حالياً." : "Calendar unavailable.",
    empty: isArabic
      ? "لا توجد أحداث مهمة متاحة حالياً."
      : "No important events currently available.",
    noArchive: isArabic
      ? "سيظهر هنا الخبر بعد صدور نتيجته الفعلية."
      : "Events will appear here after their actual results are released.",
    forecast: isArabic ? "المتوقع" : "Forecast",
    previous: isArabic ? "السابق" : "Previous",
    actual: isArabic ? "الفعلي" : "Actual",
    countdown: isArabic ? "الوقت المتبقي" : "Time remaining",
    explanation: isArabic ? "ما أهمية هذا الخبر؟" : "Why does this matter?",
    impact: isArabic ? "قراءة أولية لتأثير النتيجة على الذهب" : "Initial interpretation for gold",
    source: isArabic ? "المصدر الرسمي" : "Official source",
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full space-y-6 text-white"
    >
      <div className="border-b border-[#b8954b]/30 pb-5">
        <p className="mb-2 text-xs tracking-widest text-[#c5a45e]">
          BORSAVIEW · GOLD WATCH
        </p>

        <h2 className="text-2xl font-bold text-[#e2c47e] md:text-3xl">
          {labels.title}
        </h2>

        <p className="mt-2 text-sm leading-7 text-gray-400">
          {labels.subtitle}
        </p>
      </div>

      <div className="flex gap-2 rounded-xl border border-[#b8954b]/20 bg-[#101510] p-2">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`flex-1 rounded-lg px-3 py-3 text-sm font-semibold transition ${
            activeTab === "upcoming"
              ? "bg-[#b8954b]/20 text-[#e2c47e]"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {labels.upcoming}
          <span className="ms-2 text-xs opacity-70">
            {upcoming.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("archive")}
          className={`flex-1 rounded-lg px-3 py-3 text-sm font-semibold transition ${
            activeTab === "archive"
              ? "bg-[#b8954b]/20 text-[#e2c47e]"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {labels.archive}
          <span className="ms-2 text-xs opacity-70">
            {archive.length}
          </span>
        </button>
      </div>

      {loading && (
        <div className="rounded-xl border border-[#b8954b]/20 bg-[#101510] p-6 text-center text-gray-400">
          {labels.loading}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-900/40 bg-red-950/20 p-5 text-center text-sm text-gray-300">
          {labels.error}
        </div>
      )}

      {!loading && !error && activeTab === "upcoming" && (
        <div className="space-y-3">
          {upcoming.length === 0 && (
            <div className="rounded-xl border border-[#b8954b]/20 bg-[#101510] p-6 text-center text-gray-400">
              {labels.empty}
            </div>
          )}

          {upcoming.map((event) => {
            const remaining = toMilliseconds(event.ts) - now;
            const info = getEventInfo(event.title, isArabic);
            const source = getSource(event.title);
            const released = remaining <= 0;

            return (
              <article
                key={eventKey(event)}
                className="rounded-xl border border-[#b8954b]/25 bg-[#101510] p-4 transition hover:border-[#b8954b]/50 md:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-[#b8954b]/30 bg-[#b8954b]/10 px-3 py-1 text-xs font-semibold text-[#e2c47e]">
                    USD · {event.impact}
                  </span>

                  <span className="text-xs text-gray-400">
                    {formatDate(event.ts, locale)}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-relaxed text-white">
                  {event.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-400">
                  {info}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-black/30 p-3">
                    <p className="text-xs text-gray-500">{labels.forecast}</p>
                    <p className="mt-2 text-sm font-bold text-[#e2c47e]">
                      {event.forecast || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-black/30 p-3">
                    <p className="text-xs text-gray-500">{labels.previous}</p>
                    <p className="mt-2 text-sm font-bold text-gray-200">
                      {event.previous || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-black/30 p-3">
                    <p className="text-xs text-gray-500">{labels.actual}</p>
                    <p className="mt-2 text-sm font-bold text-[#e2c47e]">
                      {event.actual || "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-[#b8954b]/20 bg-[#b8954b]/[0.06] p-3">
                  <p className="text-xs text-[#c5a45e]">
                    {labels.countdown}
                  </p>
                  <p className="mt-1 text-lg font-bold tabular-nums text-[#e2c47e]">
                    {released
                      ? event.actual
                        ? isArabic
                          ? "صدرت النتيجة"
                          : "Result released"
                        : labels.actual + " —"
                      : formatCountdown(remaining, isArabic)}
                  </p>
                </div>

                {event.actual && (
                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    <strong className="text-[#e2c47e]">
                      {labels.impact}:{" "}
                    </strong>
                    {getGoldImpact(event, isArabic)}
                  </p>
                )}

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-xs text-[#c5a45e] underline underline-offset-4 hover:text-[#e2c47e]"
                >
                  {labels.source}: {source.name} ↗
                </a>
              </article>
            );
          })}
        </div>
      )}

      {!loading && activeTab === "archive" && (
        <div className="space-y-3">
          <p className="text-xs leading-6 text-gray-500">
            {isArabic
              ? "تُحفظ النتائج الفعلية التي يلتقطها هذا المتصفح لمدة 90 يوماً."
              : "Actual results captured by this browser are retained for 90 days."}
          </p>

          {archiveSorted.length === 0 && (
            <div className="rounded-xl border border-[#b8954b]/20 bg-[#101510] p-6 text-center text-sm leading-7 text-gray-400">
              {labels.noArchive}
            </div>
          )}

          {archiveSorted.map((event) => {
            const source = getSource(event.title);

            return (
              <article
                key={eventKey(event)}
                className="rounded-xl border border-[#b8954b]/25 bg-[#101510] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#c5a45e]">
                    USD
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(event.ts, locale)}
                  </span>
                </div>

                <h3 className="mt-3 font-bold leading-7 text-white">
                  {event.title}
                </h3>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-black/30 p-3">
                    <p className="text-xs text-gray-500">{labels.previous}</p>
                    <p className="mt-2 text-sm font-semibold text-gray-200">
                      {event.previous || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-black/30 p-3">
                    <p className="text-xs text-gray-500">{labels.forecast}</p>
                    <p className="mt-2 text-sm font-semibold text-[#e2c47e]">
                      {event.forecast || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-black/30 p-3">
                    <p className="text-xs text-gray-500">{labels.actual}</p>
                    <p className="mt-2 text-sm font-semibold text-[#e2c47e]">
                      {event.actual || "—"}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  <strong className="text-[#e2c47e]">
                    {labels.impact}:{" "}
                  </strong>
                  {getGoldImpact(event, isArabic)}
                </p>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs text-[#c5a45e] underline underline-offset-4"
                >
                  {labels.source}: {source.name} ↗
                </a>
              </article>
            );
          })}
        </div>
      )}

      <div className="rounded-lg border border-white/10 bg-[#101510] p-4">
        <p className="text-xs leading-7 text-gray-500">
          {isArabic
            ? "تنبيه: تفسير تأثير البيانات احتمالي وتعليمي، وليس إشارة تداول. قد تختلف استجابة الذهب بحسب توقعات السوق والدولار وعوائد السندات والأحداث الأخرى. الأرشيف المحلي لا ينتقل بين الأجهزة."
            : "Note: These interpretations are educational possibilities, not trading signals. Gold may react differently depending on expectations, the dollar, bond yields and other events. The local archive does not sync between devices."}
        </p>
      </div>

      <div className="border-t border-[#b8954b]/20 pt-4">
        <p className="mb-3 text-xs font-semibold text-[#c5a45e]">
          {isArabic ? "مصادر البيانات الرسمية" : "Official data sources"}
        </p>

        <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs">
          <a
            href="https://www.bls.gov/schedule/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#e2c47e]"
          >
            BLS ↗
          </a>

          <a
            href="https://www.federalreserve.gov/monetarypolicy.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#e2c47e]"
          >
            Federal Reserve ↗
          </a>

          <a
            href="https://www.bea.gov/news/schedule"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#e2c47e]"
          >
            BEA ↗
          </a>

          <a
            href="https://showmytrades.com/tools/economic-calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#e2c47e]"
          >
            ShowMyTrades ↗
          </a>
        </div>
      </div>
    </section>
  );
}
