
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

type CalendarResponse = {
  server_time?: number;
  events?: EconomicEvent[];
};

type Props = {
  locale: string;
};

type EventInfo = {
  title: string;
  description: string;
  impact: string;
};

function toMilliseconds(value: number): number {
  return value < 1000000000000 ? value * 1000 : value;
}

function getEventInfo(
  title: string,
  isArabic: boolean
): EventInfo {
  const value = title.toLowerCase();

  if (
    value.includes("consumer price") ||
    value.includes("cpi") ||
    value.includes("inflation")
  ) {
    return {
      title: isArabic ? "مؤشر التضخم" : "Inflation Indicator",
      description: isArabic
        ? "يقيس هذا الخبر مدى ارتفاع أسعار السلع والخدمات. عندما ترتفع الأسعار باستمرار، فهذا يعني أن التضخم يزداد."
        : "This report measures how quickly prices of goods and services are rising.",
      impact: isArabic
        ? "إذا جاءت قراءة التضخم أعلى من المتوقع، فقد تزداد توقعات رفع الفائدة أو إبقائها مرتفعة، مما قد يدعم الدولار ويضغط على الذهب. أما القراءة الأقل فقد تؤدي إلى العكس. لكن رد فعل الأسواق ليس مضموناً."
        : "A higher-than-expected reading may increase expectations of higher interest rates, potentially supporting the dollar and pressuring gold. A lower reading may have the opposite effect. Market reactions are not guaranteed.",
    };
  }

  if (
    value.includes("nonfarm") ||
    value.includes("payroll") ||
    value.includes("employment change") ||
    value.includes("jobs")
  ) {
    return {
      title: isArabic ? "تقرير الوظائف الأمريكية" : "US Jobs Report",
      description: isArabic
        ? "يوضح هذا التقرير عدد الوظائف الجديدة التي أُضيفت إلى الاقتصاد الأمريكي، ويعطي فكرة عن قوة سوق العمل."
        : "This report shows how many jobs were added to the US economy and helps measure the strength of the labor market.",
      impact: isArabic
        ? "الوظائف الأقوى من المتوقع قد تدعم الدولار إذا عززت توقعات بقاء الفائدة مرتفعة، وقد تضغط على الذهب. أما ضعف الوظائف فقد يضعف الدولار أحياناً ويدعم الذهب. توجد عوامل أخرى تؤثر في النتيجة."
        : "Stronger job growth may support the dollar if it increases expectations of higher interest rates, while weaker growth may sometimes weaken the dollar and support gold. Other factors also matter.",
    };
  }

  if (
    value.includes("unemployment") ||
    value.includes("jobless")
  ) {
    return {
      title: isArabic ? "معدل البطالة" : "Unemployment Rate",
      description: isArabic
        ? "يوضح نسبة الأشخاص القادرين على العمل والباحثين عنه دون أن يجدوا وظيفة."
        : "This indicator shows the percentage of people who are looking for work but do not have a job.",
      impact: isArabic
        ? "ارتفاع البطالة قد يشير إلى ضعف سوق العمل ويؤثر في توقعات الفائدة والدولار. انخفاضها قد يشير إلى قوة سوق العمل. تأثير الخبر يعتمد على توقعات الأسواق وبقية البيانات."
        : "Higher unemployment may indicate a weaker labor market and influence interest-rate expectations and the dollar. Lower unemployment may indicate a stronger labor market. The impact depends on expectations and other data.",
    };
  }

  if (
    value.includes("federal funds") ||
    value.includes("interest rate decision") ||
    value.includes("fed interest rate") ||
    value.includes("fed rate")
  ) {
    return {
      title: isArabic ? "قرار الفائدة الأمريكية" : "US Interest Rate Decision",
      description: isArabic
        ? "يعلن الاحتياطي الفيدرالي الأمريكي قرار الفائدة. وتؤثر الفائدة في تكلفة الاقتراض والإنفاق والاستثمار."
        : "The US Federal Reserve announces its interest-rate decision, which affects borrowing costs, spending and investment.",
      impact: isArabic
        ? "رفع الفائدة أو الإشارة إلى استمرارها مرتفعة قد يدعم الدولار ويضغط أحياناً على الذهب. خفض الفائدة قد يضعف الدولار ويدعم الذهب أحياناً. المهم أيضاً هو مقارنة القرار بتوقعات الأسواق."
        : "Higher rates or signals that rates will remain high may support the dollar and sometimes pressure gold. Rate cuts may sometimes weaken the dollar and support gold. The difference between the decision and market expectations also matters.",
    };
  }

  if (
    value.includes("fomc") ||
    value.includes("federal reserve")
  ) {
    return {
      title: isArabic ? "اجتماع الاحتياطي الفيدرالي" : "Federal Reserve Meeting",
      description: isArabic
        ? "اجتماع يناقش فيه مسؤولو البنك المركزي الأمريكي حالة الاقتصاد والتضخم ومستقبل السياسة النقدية."
        : "A meeting where US central bank officials discuss the economy, inflation and future monetary policy.",
      impact: isArabic
        ? "قد تؤثر تصريحات المسؤولين في توقعات الفائدة وقوة الدولار، وبالتالي في حركة الذهب. أحياناً تكون نبرة التصريحات أهم من القرار نفسه."
        : "Statements may change expectations for interest rates and influence the dollar and gold. Sometimes the tone of the statements matters more than the decision itself.",
    };
  }

  if (
    value.includes("gdp") ||
    value.includes("gross domestic")
  ) {
    return {
      title: isArabic ? "الناتج المحلي الإجمالي" : "Gross Domestic Product",
      description: isArabic
        ? "يقيس القيمة الإجمالية للسلع والخدمات التي ينتجها الاقتصاد خلال فترة زمنية معينة، ويعطي فكرة عن نمو الاقتصاد."
        : "GDP measures the total value of goods and services produced by an economy over a period of time.",
      impact: isArabic
        ? "النمو الأقوى من المتوقع قد يدعم العملة إذا زاد الثقة بالاقتصاد، بينما النمو الضعيف قد يضغط عليها. تأثيره في الذهب يعتمد على ما يعنيه ذلك بالنسبة للفائدة والدولار."
        : "Stronger-than-expected growth may support a currency, while weaker growth may pressure it. The effect on gold depends partly on interest-rate and dollar expectations.",
    };
  }

  if (
    value.includes("ppi") ||
    value.includes("producer price")
  ) {
    return {
      title: isArabic ? "مؤشر أسعار المنتجين" : "Producer Price Index",
      description: isArabic
        ? "يقيس التغير في الأسعار التي يحصل عليها المنتجون مقابل السلع والخدمات التي يقدمونها، وقد يعطي مؤشراً مبكراً عن التضخم."
        : "This indicator measures price changes received by producers and can provide clues about future inflation.",
      impact: isArabic
        ? "ارتفاع المؤشر قد يزيد المخاوف من التضخم ويؤثر في توقعات الفائدة والدولار والذهب. أما انخفاضه فقد يخفف هذه المخاوف."
        : "A higher reading may increase inflation concerns and affect interest-rate expectations, the dollar and gold. A lower reading may ease those concerns.",
    };
  }

  if (
    value.includes("ecb") ||
    value.includes("european central bank")
  ) {
    return {
      title: isArabic ? "قرار البنك المركزي الأوروبي" : "European Central Bank Decision",
      description: isArabic
        ? "يعلن البنك المركزي الأوروبي قراره بشأن الفائدة والسياسة النقدية في منطقة اليورو."
        : "The European Central Bank announces its interest-rate and monetary-policy decisions for the euro area.",
      impact: isArabic
        ? "قد يؤثر القرار في قوة اليورو مقابل الدولار، وبالتالي في حركة زوج اليورو والدولار. وتهم الأسواق أيضاً تصريحات البنك عن مستقبل الفائدة."
        : "The decision may affect the euro against the dollar and therefore the EUR/USD pair. Markets also pay attention to guidance about future rates.",
    };
  }

  if (
    value.includes("boe") ||
    value.includes("bank of england")
  ) {
    return {
      title: isArabic ? "قرار بنك إنجلترا" : "Bank of England Decision",
      description: isArabic
        ? "يعلن بنك إنجلترا قراره بشأن أسعار الفائدة والسياسة النقدية في المملكة المتحدة."
        : "The Bank of England announces its interest-rate and monetary-policy decision for the UK.",
      impact: isArabic
        ? "قد يؤثر القرار في قيمة الجنيه الإسترليني مقابل العملات الأخرى، وخصوصاً زوج الجنيه مقابل الدولار."
        : "The decision may affect the pound against other currencies, especially GBP/USD.",
    };
  }

  return {
    title: title,
    description: isArabic
      ? "هذا خبر اقتصادي مجدول تتابعه الأسواق لأنه قد يقدم معلومات جديدة عن حالة الاقتصاد أو السياسة النقدية."
      : "This scheduled economic release may provide new information about the economy or monetary policy.",
    impact: isArabic
      ? "يعتمد تأثير هذا الخبر على نتيجته مقارنة بتوقعات الأسواق، وعلى الظروف الاقتصادية وقت صدوره. لا يمكن تحديد اتجاه السوق من اسم الخبر وحده."
      : "Its impact depends on the result compared with market expectations and the economic conditions at the time. The market direction cannot be determined from the event name alone.",
  };
}

function formatCountdown(milliseconds: number, isArabic: boolean) {
  if (milliseconds <= 0) {
    return isArabic ? "حان موعد الإصدار" : "Release time reached";
  }

  const totalSeconds = Math.floor(milliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const values = [
    { value: days, ar: "يوم", en: "D" },
    { value: hours, ar: "ساعة", en: "H" },
    { value: minutes, ar: "دقيقة", en: "M" },
    { value: seconds, ar: "ثانية", en: "S" },
  ];

  return values
    .map((item) =>
      isArabic
        ? `${item.value} ${item.ar}`
        : `${item.value}${item.en}`
    )
    .join(" : ");
}

function formatEventDate(timestamp: number, locale: string) {
  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar" : "en-GB",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(new Date(toMilliseconds(timestamp)));
}

function getImpactLabel(impact: string, isArabic: boolean) {
  const value = impact.toLowerCase();

  if (value.includes("high")) {
    return isArabic ? "أهمية مرتفعة" : "High impact";
  }

  if (value.includes("medium")) {
    return isArabic ? "أهمية متوسطة" : "Medium impact";
  }

  return isArabic ? "أهمية منخفضة" : "Low impact";
}

export default function EconomicCalendar({ locale }: Props) {
  const isArabic = locale === "ar";

  const [events, setEvents] = useState<EconomicEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [serverOffset, setServerOffset] = useState(0);

  useEffect(() => {
    let mounted = true;

    async function loadCalendar() {
      try {
        const response = await fetch("/api/economic-calendar", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Calendar request failed");
        }

        const data: CalendarResponse = await response.json();

        if (!mounted) return;

        if (typeof data.server_time === "number") {
          const serverTime = toMilliseconds(data.server_time);
          setServerOffset(serverTime - Date.now());
        }

        setEvents(
          Array.isArray(data.events)
            ? data.events.filter(
                (event) =>
                  event &&
                  typeof event.ts === "number" &&
                  typeof event.title === "string"
              )
            : []
        );

        setError(false);
      } catch {
        if (mounted) {
          setError(true);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadCalendar();

    const refreshInterval = window.setInterval(
      loadCalendar,
      15 * 60 * 1000
    );

    return () => {
      mounted = false;
      window.clearInterval(refreshInterval);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const currentTime = now + serverOffset;

  const visibleEvents = events
    .filter((event) => {
      const eventTime = toMilliseconds(event.ts);
      return eventTime >= currentTime - 2 * 60 * 60 * 1000;
    })
    .sort((a, b) => a.ts - b.ts);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="w-full space-y-8 text-white"
    >
      <div className="border-b border-[#b8954b]/40 pb-5">
        <p className="mb-2 text-sm font-medium tracking-widest text-[#c5a45e]">
          {isArabic ? "متابعة الأسواق" : "MARKET WATCH"}
        </p>

        <h2 className="text-2xl font-bold text-[#e2c47e] md:text-3xl">
          {isArabic ? "التقويم الاقتصادي" : "Economic Calendar"}
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-8 text-gray-400">
          {isArabic
            ? "تابع مواعيد أهم البيانات الاقتصادية، وتعرّف على معناها وتأثيرها المحتمل في الأسواق بطريقة مبسطة."
            : "Follow important economic releases and understand their meaning and possible market impact in simple language."}
        </p>
      </div>

      {loading && (
        <div className="rounded-xl border border-[#b8954b]/20 bg-[#111713] p-6 text-center text-gray-300">
          {isArabic ? "جارٍ تحميل الأحداث الاقتصادية..." : "Loading economic events..."}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-900/50 bg-[#171111] p-5 text-sm leading-7 text-gray-300">
          {isArabic
            ? "تعذر تحميل التقويم الاقتصادي حالياً. يرجى المحاولة لاحقاً."
            : "The economic calendar could not be loaded. Please try again later."}
        </div>
      )}

      {!loading && !error && visibleEvents.length === 0 && (
        <div className="rounded-xl border border-[#b8954b]/20 bg-[#111713] p-6 text-center text-gray-300">
          {isArabic
            ? "لا توجد أحداث اقتصادية قادمة ضمن البيانات المتاحة حالياً."
            : "There are no upcoming economic events in the available data."}
        </div>
      )}

      <div className="space-y-6">
        {visibleEvents.map((event, index) => {
          const eventTime = toMilliseconds(event.ts);
          const remaining = eventTime - currentTime;
          const info = getEventInfo(event.title, isArabic);

          const isPast = remaining <= 0;
          const eventKey = event.id ?? `${event.ts}-${event.title}-${index}`;

          return (
            <article
              key={eventKey}
              className="overflow-hidden rounded-2xl border border-[#b8954b]/30 bg-[#0d1510] shadow-lg shadow-black/20"
            >
              <div className="space-y-5 p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[#b8954b]/40 bg-[#b8954b]/10 px-3 py-1 text-sm font-bold text-[#e2c47e]">
                      {event.currency}
                    </span>

                    <span className="rounded-md bg-white/5 px-3 py-1 text-xs text-gray-300">
                      {getImpactLabel(event.impact, isArabic)}
                    </span>
                  </div>

                  <span className="text-xs text-gray-400">
                    {formatEventDate(event.ts, locale)}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold leading-relaxed text-white">
                    {event.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    {info.title}
                  </p>
                </div>

                <div className="rounded-xl border border-[#b8954b]/20 bg-black/30 p-4">
                  <p className="mb-2 text-xs font-semibold text-[#c5a45e]">
                    {isArabic ? "العد التنازلي للإصدار" : "TIME UNTIL RELEASE"}
                  </p>

                  <p
                    className={`text-lg font-bold tabular-nums ${
                      isPast ? "text-gray-300" : "text-[#e2c47e]"
                    }`}
                  >
                    {formatCountdown(remaining, isArabic)}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-white/[0.04] p-3">
                    <p className="text-xs text-gray-500">
                      {isArabic ? "المتوقع" : "Forecast"}
                    </p>
                    <p className="mt-2 font-semibold text-gray-200">
                      {event.forecast || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white/[0.04] p-3">
                    <p className="text-xs text-gray-500">
                      {isArabic ? "السابق" : "Previous"}
                    </p>
                    <p className="mt-2 font-semibold text-gray-200">
                      {event.previous || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white/[0.04] p-3">
                    <p className="text-xs text-gray-500">
                      {isArabic ? "النتيجة الفعلية" : "Actual"}
                    </p>
                    <p className="mt-2 font-semibold text-[#e2c47e]">
                      {event.actual || "—"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-white/10 pt-5">
                  <div>
                    <h4 className="mb-2 font-bold text-[#e2c47e]">
                      {isArabic ? "ما معنى هذا الخبر؟" : "What does this event mean?"}
                    </h4>

                    <p className="text-sm leading-8 text-gray-300">
                      {info.description}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#b8954b]/25 bg-[#b8954b]/[0.07] p-4">
                    <h4 className="mb-2 font-bold text-[#e2c47e]">
                      {isArabic ? "ما تأثيره المحتمل في الأسواق؟" : "What could its market impact be?"}
                    </h4>

                    <p className="text-sm leading-8 text-gray-300">
                      {info.impact}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#111713] p-4">
        <p className="text-xs leading-7 text-gray-400">
          {isArabic
            ? "ملاحظة تعليمية: التأثيرات المذكورة احتمالات عامة وليست نتائج مؤكدة. قد تتفاعل الأسواق بشكل مختلف بحسب توقعات المستثمرين والبيانات الأخرى والظروف الاقتصادية. العد التنازلي يعرض موعد الخبر فقط، وليس إشارة لاتخاذ قرار تداول."
            : "Educational note: These are general possibilities, not guaranteed outcomes. Markets may react differently depending on expectations, other data and economic conditions. The countdown only shows the event time; it is not a trading signal."}
        </p>
      </div>

      <p className="text-center text-xs text-gray-500">
        {isArabic ? "مصدر بيانات التقويم: " : "Calendar data source: "}
        <a
          href="https://showmytrades.com/tools/economic-calendar"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#c5a45e] underline underline-offset-4"
        >
          ShowMyTrades
        </a>
      </p>
    </section>
  );
}
