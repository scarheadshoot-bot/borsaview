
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
  arabicName: string;
  description: string;
  higher: string;
  lower: string;
  note: string;
  sourceName: string;
  sourceUrl: string;
};

const SOURCES = {
  bls: {
    name: "مكتب إحصاءات العمل الأمريكي",
    url: "https://www.bls.gov/schedule/",
  },
  census: {
    name: "مكتب الإحصاء الأمريكي",
    url: "https://www.census.gov/economic-indicators/calendar-listview.html",
  },
  bea: {
    name: "مكتب التحليل الاقتصادي الأمريكي",
    url: "https://www.bea.gov/news/schedule",
  },
  fed: {
    name: "الاحتياطي الفيدرالي الأمريكي",
    url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
  },
  eurostat: {
    name: "يوروستات - الإحصاءات الأوروبية",
    url: "https://ec.europa.eu/eurostat/news/euro-indicators/release-calendar",
  },
  ecb: {
    name: "البنك المركزي الأوروبي",
    url: "https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html",
  },
  destatis: {
    name: "مكتب الإحصاء الألماني",
    url: "https://www.destatis.de/EN/Themes/Economic-Sectors-Enterprises/Industry-Manufacturing/_node.html",
  },
  onsInflation: {
    name: "مكتب الإحصاءات الوطني البريطاني",
    url: "https://www.ons.gov.uk/economy/inflationandpriceindices",
  },
  onsJobs: {
    name: "إحصاءات سوق العمل البريطاني",
    url: "https://www.ons.gov.uk/employmentandlabourmarket",
  },
  boe: {
    name: "بنك إنجلترا",
    url: "https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates",
  },
};

function toMilliseconds(value: number): number {
  return value < 1000000000000 ? value * 1000 : value;
}

function getSource(title: string, currency: string) {
  const name = title.toLowerCase();
  const code = currency.toUpperCase();

  if (
    name.includes("fomc") ||
    name.includes("federal reserve") ||
    name.includes("fed rate") ||
    name.includes("federal funds")
  ) {
    return SOURCES.fed;
  }

  if (
    name.includes("ecb") ||
    name.includes("european central bank")
  ) {
    return SOURCES.ecb;
  }

  if (
    name.includes("boe") ||
    name.includes("bank of england") ||
    name.includes("uk interest rate")
  ) {
    return SOURCES.boe;
  }

  if (
    name.includes("factory orders") ||
    name.includes("industrial orders")
  ) {
    if (code === "EUR") return SOURCES.destatis;
    if (code === "USD") return SOURCES.census;
  }

  if (
    name.includes("house price") ||
    name.includes("housing price") ||
    name.includes("lloyds")
  ) {
    return SOURCES.onsInflation;
  }

  if (
    name.includes("consumer price") ||
    name.includes("cpi") ||
    name.includes("inflation") ||
    name.includes("ppi") ||
    name.includes("producer price")
  ) {
    if (code === "USD") return SOURCES.bls;
    if (code === "GBP") return SOURCES.onsInflation;
    return SOURCES.eurostat;
  }

  if (
    name.includes("nonfarm") ||
    name.includes("payroll") ||
    name.includes("unemployment") ||
    name.includes("employment") ||
    name.includes("jobless")
  ) {
    if (code === "USD") return SOURCES.bls;
    if (code === "GBP") return SOURCES.onsJobs;
    return SOURCES.eurostat;
  }

  if (
    name.includes("gdp") ||
    name.includes("gross domestic") ||
    name.includes("personal consumption") ||
    name.includes("pce")
  ) {
    if (code === "USD") return SOURCES.bea;
    return SOURCES.eurostat;
  }

  if (code === "USD") return SOURCES.bls;
  if (code === "GBP") return SOURCES.onsInflation;

  return SOURCES.eurostat;
}

function getEventInfo(
  title: string,
  currency: string,
  isArabic: boolean
): EventInfo {
  const value = title.toLowerCase();
  const source = getSource(title, currency);

  const info = (
    arabicName: string,
    englishName: string,
    descriptionAr: string,
    descriptionEn: string,
    higherAr: string,
    higherEn: string,
    lowerAr: string,
    lowerEn: string,
    noteAr: string,
    noteEn: string
  ): EventInfo => ({
    arabicName: isArabic ? arabicName : englishName,
    description: isArabic ? descriptionAr : descriptionEn,
    higher: isArabic ? higherAr : higherEn,
    lower: isArabic ? lowerAr : lowerEn,
    note: isArabic ? noteAr : noteEn,
    sourceName: source.name,
    sourceUrl: source.url,
  });

  // التضخم وأسعار المستهلك
  if (
    value.includes("consumer price") ||
    value.includes("cpi") ||
    value.includes("inflation rate")
  ) {
    return info(
      "مؤشر أسعار المستهلك والتضخم",
      "Consumer Price Index",
      "يقيس تغير أسعار السلع والخدمات التي يشتريها الناس، مثل الطعام والسكن والنقل. يساعدنا على معرفة هل تكاليف المعيشة ترتفع أم تنخفض.",
      "Measures changes in the prices of goods and services people buy, such as food, housing and transport.",
      "إذا جاءت القراءة أعلى من المتوقع، فقد تزداد المخاوف من التضخم، وقد ترتفع توقعات الفائدة. هذا قد يدعم العملة ويضغط أحياناً على الذهب.",
      "A higher reading may increase inflation concerns and interest-rate expectations. This may support the currency and sometimes pressure gold.",
      "إذا جاءت القراءة أقل من المتوقع، فقد تخف مخاوف التضخم وتنخفض توقعات الفائدة، وقد يحدث العكس في العملة والذهب.",
      "A lower reading may ease inflation concerns and rate expectations, potentially having the opposite effect on the currency and gold.",
      "المهم هو الفرق بين الرقم الفعلي والتوقعات، وليس الرقم وحده.",
      "The difference between the actual result and expectations matters, not just the number."
    );
  }

  // أسعار المنتجين
  if (
    value.includes("producer price") ||
    value.includes("ppi")
  ) {
    return info(
      "مؤشر أسعار المنتجين",
      "Producer Price Index",
      "يقيس تغير الأسعار التي يحصل عليها المنتجون مقابل السلع والخدمات. وقد يكشف عن ضغوط الأسعار قبل وصولها إلى المستهلك.",
      "Measures price changes received by producers and can provide clues about future consumer inflation.",
      "ارتفاعه أكثر من المتوقع قد يشير إلى زيادة ضغوط الأسعار، وقد يؤثر في توقعات الفائدة وقوة العملة.",
      "A higher-than-expected reading may indicate stronger price pressures and affect interest-rate expectations and the currency.",
      "انخفاضه عن المتوقع قد يشير إلى تراجع ضغوط الأسعار، وقد يخفف توقعات التضخم.",
      "A lower reading may indicate easing price pressures and reduce inflation expectations.",
      "تأثيره في الذهب يعتمد على تفسير الأسواق للبيانات وتوقعات الفائدة.",
      "Its effect on gold depends on how markets interpret the data and interest-rate expectations."
    );
  }

  // الوظائف الأمريكية
  if (
    value.includes("nonfarm") ||
    value.includes("non-farm") ||
    value.includes("payroll") ||
    value.includes("employment change")
  ) {
    return info(
      "تقرير الوظائف الجديدة",
      "Employment and Nonfarm Payrolls",
      "يوضح عدد الوظائف الجديدة التي أُضيفت إلى سوق العمل، ويعطي فكرة عن قوة الاقتصاد وفرص العمل.",
      "Shows how many new jobs were added and helps measure the strength of the labor market.",
      "عدد وظائف أعلى من المتوقع قد يشير إلى قوة سوق العمل، وقد يدعم العملة إذا زاد توقع استمرار الفائدة مرتفعة.",
      "More jobs than expected may indicate a strong labor market and support the currency if rate expectations rise.",
      "عدد وظائف أقل من المتوقع قد يشير إلى تباطؤ سوق العمل، وقد يضعف العملة إذا انخفضت توقعات الفائدة.",
      "Fewer jobs than expected may indicate a slowing labor market and weaken the currency if rate expectations fall.",
      "يجب قراءة التقرير مع البطالة والأجور، وليس منفرداً.",
      "Read this report alongside unemployment and wage data, not in isolation."
    );
  }

  // البطالة
  if (
    value.includes("unemployment") ||
    value.includes("jobless")
  ) {
    return info(
      "معدل البطالة",
      "Unemployment Rate",
      "يوضح نسبة الأشخاص القادرين على العمل والباحثين عن وظيفة دون أن يجدوا عملاً.",
      "Shows the percentage of people who are looking for work but do not have a job.",
      "ارتفاع البطالة أكثر من المتوقع قد يشير إلى ضعف سوق العمل، وقد يضغط على العملة.",
      "Higher-than-expected unemployment may indicate a weaker labor market and may pressure the currency.",
      "انخفاض البطالة عن المتوقع قد يشير إلى تحسن سوق العمل، وقد يدعم العملة.",
      "Lower-than-expected unemployment may indicate a stronger labor market and may support the currency.",
      "انخفاض البطالة ليس إيجابياً دائماً إذا كان مصحوباً بضغوط تضخمية قوية.",
      "Lower unemployment is not always positive if accompanied by strong inflationary pressure."
    );
  }

  // الأجور
  if (
    value.includes("average earnings") ||
    value.includes("average hourly") ||
    value.includes("wage")
  ) {
    return info(
      "متوسط الأجور",
      "Average Earnings and Wages",
      "يقيس التغير في رواتب العاملين، ويساعد على فهم قدرة الناس على الإنفاق ومدى وجود ضغوط على الأسعار.",
      "Measures changes in workers' pay and helps explain consumer spending and possible price pressures.",
      "ارتفاع الأجور أكثر من المتوقع قد يزيد الإنفاق والمخاوف من التضخم، وقد يدعم العملة.",
      "Faster wage growth may increase spending and inflation concerns, potentially supporting the currency.",
      "تباطؤ نمو الأجور قد يخفف ضغوط التضخم، وقد يؤثر في توقعات الفائدة.",
      "Slower wage growth may ease inflation pressure and influence rate expectations.",
      "تُفسر الأجور عادة مع بيانات الوظائف والتضخم.",
      "Wage data is usually interpreted alongside employment and inflation reports."
    );
  }

  // الفائدة الأمريكية
  if (
    value.includes("federal funds") ||
    value.includes("interest rate decision") ||
    value.includes("fed rate") ||
    value.includes("interest rate")
  ) {
    return info(
      "قرار أسعار الفائدة",
      "Interest Rate Decision",
      "يعلن البنك المركزي مستوى الفائدة. وتؤثر الفائدة في تكلفة القروض والادخار والإنفاق داخل الاقتصاد.",
      "The central bank announces its interest-rate decision, which affects borrowing, saving and spending.",
      "رفع الفائدة أو الإشارة إلى بقائها مرتفعة قد يدعم العملة، وقد يضغط أحياناً على الذهب.",
      "Higher rates or guidance that rates will stay high may support the currency and sometimes pressure gold.",
      "خفض الفائدة أو الإشارة إلى تخفيضها قد يضعف العملة أحياناً ويدعم الذهب.",
      "Lower rates or guidance toward cuts may sometimes weaken the currency and support gold.",
      "قد يكون تثبيت الفائدة مهماً أيضاً إذا اختلف عن توقعات الأسواق.",
      "Holding rates steady can also matter if it differs from market expectations."
    );
  }

  // اجتماعات البنوك المركزية
  if (
    value.includes("fomc") ||
    value.includes("federal reserve") ||
    value.includes("monetary policy meeting")
  ) {
    return info(
      "اجتماع البنك المركزي",
      "Central Bank Policy Meeting",
      "اجتماع يناقش فيه مسؤولو البنك المركزي التضخم والنمو والوظائف، ويحددون توجه السياسة النقدية.",
      "A meeting where central bank officials discuss inflation, growth and employment and set monetary-policy direction.",
      "التصريحات الأكثر تشدداً بشأن التضخم والفائدة قد تدعم العملة وتضغط أحياناً على الذهب.",
      "More hawkish comments about inflation and rates may support the currency and sometimes pressure gold.",
      "التصريحات الأكثر ميلاً للتيسير قد تضغط على العملة وقد تدعم الذهب أحياناً.",
      "More dovish comments may pressure the currency and sometimes support gold.",
      "اقرأ البيان والتصريحات؛ فقد تكون النبرة أهم من القرار نفسه.",
      "Read the statement and remarks; their tone may matter as much as the decision."
    );
  }

  // الناتج المحلي
  if (
    value.includes("gdp") ||
    value.includes("gross domestic")
  ) {
    return info(
      "الناتج المحلي الإجمالي",
      "Gross Domestic Product",
      "يقيس القيمة الإجمالية للسلع والخدمات التي ينتجها الاقتصاد خلال فترة معينة، ويعطي فكرة عن نموه.",
      "Measures the total value of goods and services produced by an economy over a period.",
      "نمو أعلى من المتوقع قد يشير إلى اقتصاد أقوى، وقد يدعم العملة.",
      "Stronger-than-expected growth may indicate a stronger economy and support the currency.",
      "نمو أقل من المتوقع قد يشير إلى تباطؤ اقتصادي، وقد يضغط على العملة.",
      "Weaker-than-expected growth may indicate a slowdown and pressure the currency.",
      "قد تؤثر توقعات الفائدة في طريقة تفاعل الذهب مع هذا الخبر.",
      "Interest-rate expectations may influence how gold reacts to this report."
    );
  }

  // طلبات المصانع
  if (
    value.includes("factory orders") ||
    value.includes("industrial orders") ||
    value.includes("manufacturers' new orders")
  ) {
    return info(
      "طلبات المصانع الجديدة",
      "Factory Orders",
      "يقيس قيمة أو حجم الطلبات الجديدة التي تتلقاها المصانع. وهو مؤشر يساعد على معرفة هل النشاط الصناعي يتوسع أم يتراجع.",
      "Measures new orders received by factories and helps show whether industrial activity is expanding or slowing.",
      "ارتفاع الطلبات أكثر من المتوقع قد يشير إلى نشاط صناعي أقوى، وقد يدعم العملة المرتبطة بالاقتصاد.",
      "Higher-than-expected orders may indicate stronger industrial activity and may support the related currency.",
      "انخفاض الطلبات عن المتوقع قد يشير إلى تباطؤ النشاط الصناعي، وقد يضغط على العملة.",
      "Lower-than-expected orders may indicate weaker industrial activity and may pressure the currency.",
      "إذا كان الخبر سنوياً YoY فهو يقارن بالسنة الماضية، وإذا كان شهرياً MoM فهو يقارن بالشهر السابق.",
      "YoY compares with the same period last year; MoM compares with the previous month."
    );
  }

  // مبيعات التجزئة
  if (
    value.includes("retail sales") ||
    value.includes("retail trade")
  ) {
    return info(
      "مبيعات التجزئة",
      "Retail Sales",
      "تقيس قيمة المبيعات التي تحققها المتاجر، وتوضح مدى إنفاق المستهلكين على السلع.",
      "Measures sales made by retailers and gives an indication of consumer spending.",
      "ارتفاع المبيعات أكثر من المتوقع قد يشير إلى إنفاق قوي، وقد يدعم العملة.",
      "Stronger-than-expected sales may indicate robust consumer spending and support the currency.",
      "انخفاض المبيعات عن المتوقع قد يشير إلى تراجع الإنفاق، وقد يضغط على العملة.",
      "Weaker-than-expected sales may indicate reduced spending and pressure the currency.",
      "قد تتأثر القراءة بالمواسم والعطلات وتغير الأسعار.",
      "The result can be affected by seasonal patterns, holidays and price changes."
    );
  }

  // أسعار المنازل
  if (
    value.includes("house price") ||
    value.includes("housing price") ||
    value.includes("lloyds")
  ) {
    return info(
      "مؤشر أسعار المنازل",
      "House Price Index",
      "يقيس تغير أسعار المنازل، ويساعد على فهم حالة سوق العقارات والطلب على السكن.",
      "Measures changes in house prices and helps show the condition of the housing market.",
      "ارتفاع الأسعار أكثر من المتوقع قد يشير إلى قوة الطلب على العقارات، لكنه قد يزيد صعوبة تحمل تكاليف السكن.",
      "Higher-than-expected prices may indicate stronger housing demand, but can also make housing less affordable.",
      "انخفاض الأسعار عن المتوقع قد يشير إلى ضعف الطلب أو تراجع سوق العقارات.",
      "Lower-than-expected prices may indicate weaker housing demand or a softer property market.",
      "تأثير هذا المؤشر على العملة عادة غير مباشر، ويعتمد على بقية البيانات.",
      "The effect on the currency is usually indirect and depends on other economic data."
    );
  }

  // مؤشر مديري المشتريات
  if (
    value.includes("pmi") ||
    value.includes("purchasing managers")
  ) {
    return info(
      "مؤشر مديري المشتريات",
      "Purchasing Managers' Index",
      "استطلاع يسأل الشركات عن نشاطها وطلبات العملاء والإنتاج والتوظيف. قراءة أعلى من 50 تعني عادة توسع النشاط، وأقل من 50 تعني انكماشه.",
      "A survey of businesses about activity, orders, production and employment. A reading above 50 usually signals expansion; below 50 signals contraction.",
      "قراءة أعلى من المتوقع قد تشير إلى تحسن نشاط الشركات، وقد تدعم العملة.",
      "A higher-than-expected reading may indicate improving business activity and support the currency.",
      "قراءة أقل من المتوقع قد تشير إلى ضعف النشاط، وقد تضغط على العملة.",
      "A lower-than-expected reading may indicate weaker activity and pressure the currency.",
      "تختلف دلالة المؤشر بحسب القطاع: الصناعي أو الخدمي.",
      "The meaning depends on whether the survey covers manufacturing or services."
    );
  }

  // ثقة المستهلك
  if (
    value.includes("consumer confidence") ||
    value.includes("consumer sentiment")
  ) {
    return info(
      "مؤشر ثقة المستهلك",
      "Consumer Confidence",
      "يقيس مدى تفاؤل أو تشاؤم المستهلكين بشأن الاقتصاد والوظائف ووضعهم المالي.",
      "Measures how optimistic or pessimistic consumers feel about the economy, jobs and their finances.",
      "ارتفاع الثقة أكثر من المتوقع قد يشير إلى استعداد أكبر للإنفاق، وقد يدعم العملة.",
      "Higher-than-expected confidence may suggest stronger willingness to spend and support the currency.",
      "انخفاض الثقة عن المتوقع قد يشير إلى الحذر في الإنفاق، وقد يضغط على العملة.",
      "Lower-than-expected confidence may suggest more cautious spending and pressure the currency.",
      "المؤشر يعكس آراء المستهلكين وليس إنفاقهم الفعلي.",
      "This indicator reflects consumer opinions, not actual spending."
    );
  }

  // الإنتاج الصناعي
  if (
    value.includes("industrial production") ||
    value.includes("manufacturing production")
  ) {
    return info(
      "الإنتاج الصناعي",
      "Industrial Production",
      "يقيس حجم الإنتاج في المصانع والقطاعات الصناعية، ويساعد على معرفة قوة النشاط الصناعي.",
      "Measures output from factories and industrial sectors, helping show the strength of industrial activity.",
      "ارتفاع الإنتاج أكثر من المتوقع قد يشير إلى نشاط اقتصادي أقوى، وقد يدعم العملة.",
      "Stronger-than-expected production may indicate stronger economic activity and support the currency.",
      "انخفاض الإنتاج عن المتوقع قد يشير إلى تباطؤ صناعي، وقد يضغط على العملة.",
      "Weaker-than-expected production may indicate an industrial slowdown and pressure the currency.",
      "تجب مقارنة المؤشر مع الطلبات والمبيعات الصناعية.",
      "Compare this indicator with industrial orders and sales."
    );
  }

  // بيانات عامة
  return info(
    "بيان اقتصادي مجدول",
    "Scheduled Economic Release",
    "هذا خبر اقتصادي يصدر في موعد محدد، ويقدم معلومات جديدة عن حالة الاقتصاد أو أحد قطاعاته.",
    "This is a scheduled economic release that provides new information about the economy or one of its sectors.",
    "إذا جاءت القراءة أعلى من المتوقع، فيجب فهم ذلك بحسب طبيعة المؤشر؛ فالارتفاع قد يكون إيجابياً في بعض المؤشرات وسلبياً في مؤشرات أخرى.",
    "A higher reading must be interpreted according to the indicator. Higher values can be positive for some indicators and negative for others.",
    "إذا جاءت القراءة أقل من المتوقع، فيجب فهم ذلك بحسب طبيعة المؤشر؛ فالانخفاض قد يكون إيجابياً في بعض المؤشرات وسلبياً في مؤشرات أخرى.",
    "A lower reading must be interpreted according to the indicator. Lower values can be positive for some indicators and negative for others.",
    "لا يمكن تحديد تأثير الخبر من اسمه وحده. راجع تعريف المؤشر ومصدره الأصلي.",
    "The impact cannot be determined from the title alone. Check the indicator definition and original source."
  );
}

function formatCountdown(
  milliseconds: number,
  isArabic: boolean
) {
  if (milliseconds <= 0) {
    return isArabic ? "حان موعد الإصدار" : "Release time reached";
  }

  const totalSeconds = Math.floor(milliseconds / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return isArabic
      ? `${days} يوم : ${hours} ساعة : ${minutes} دقيقة`
      : `${days}d : ${hours}h : ${minutes}m`;
  }

  return [hours, minutes, seconds]
    .map((number) => String(number).padStart(2, "0"))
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
          setServerOffset(
            toMilliseconds(data.server_time) - Date.now()
          );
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
        if (mounted) setError(true);
      } finally {
        if (mounted) setLoading(false);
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
      className="w-full space-y-7 text-white"
    >
      <div className="border-b border-[#b8954b]/40 pb-5">
        <p className="mb-2 text-xs font-medium tracking-widest text-[#c5a45e]">
          {isArabic ? "متابعة الأسواق" : "MARKET WATCH"}
        </p>

        <h2 className="text-2xl font-bold text-[#e2c47e] md:text-3xl">
          {isArabic ? "مواعيد الأخبار الاقتصادية" : "Economic Calendar"}
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-8 text-gray-400">
          {isArabic
            ? "تعرف على الأخبار الاقتصادية قبل صدورها، وافهم الأرقام ومعناها، وتابع النتائج من مصادرها الأصلية."
            : "Understand scheduled economic releases, read the numbers and follow results from their original sources."}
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
          const isPast = remaining <= 0;

          const info = getEventInfo(
            event.title,
            event.currency,
            isArabic
          );

          const eventKey =
            event.id ?? `${event.ts}-${event.title}-${index}`;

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
                  <a
                    href={info.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-lg font-bold leading-relaxed text-white transition hover:text-[#e2c47e]"
                    title={isArabic ? "افتح المصدر الرسمي للخبر" : "Open the official source"}
                  >
                    <span>{event.title}</span>
                    <span className="text-sm text-[#c5a45e]">↗</span>
                  </a>

                  <h3 className="mt-2 text-xl font-bold text-[#e2c47e]">
                    {info.arabicName}
                  </h3>

                  <p className="mt-2 text-sm leading-8 text-gray-300">
                    {info.description}
                  </p>
                </div>

                <div className="rounded-xl border border-[#b8954b]/20 bg-black/30 p-4 text-center">
                  <p className="mb-2 text-xs font-semibold text-[#c5a45e]">
                    {isArabic ? "الوقت المتبقي للإصدار" : "TIME UNTIL RELEASE"}
                  </p>

                  <p className="text-xl font-bold tabular-nums text-[#e2c47e]">
                    {formatCountdown(remaining, isArabic)}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-white/[0.04] p-3">
                    <p className="text-xs text-gray-500">
                      {isArabic ? "التوقعات" : "Forecast"}
                    </p>
                    <p className="mt-2 font-semibold text-[#e2c47e]">
                      {event.forecast || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-white/[0.04] p-3">
                    <p className="text-xs text-gray-500">
                      {isArabic ? "النتيجة السابقة" : "Previous"}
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

                <div className="space-y-3 border-t border-white/10 pt-5">
                  <h4 className="font-bold text-[#e2c47e]">
                    {isArabic ? "كيف يمكن قراءة النتيجة؟" : "How to read the result"}
                  </h4>

                  <div className="rounded-xl border border-red-500/20 bg-red-950/25 p-4">
                    <div className="mb-2 flex items-center gap-2 text-red-300">
                      <span className="text-lg">↗</span>
                      <strong className="text-sm">
                        {isArabic ? "إذا جاءت القراءة أعلى من المتوقع" : "If the result is higher than expected"}
                      </strong>
                    </div>

                    <p className="text-sm leading-8 text-gray-300">
                      {info.higher}
                    </p>
                  </div>

                  <div className="rounded-xl border border-green-500/20 bg-green-950/20 p-4">
                    <div className="mb-2 flex items-center gap-2 text-green-300">
                      <span className="text-lg">↘</span>
                      <strong className="text-sm">
                        {isArabic ? "إذا جاءت القراءة أقل من المتوقع" : "If the result is lower than expected"}
                      </strong>
                    </div>

                    <p className="text-sm leading-8 text-gray-300">
                      {info.lower}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#b8954b]/20 bg-[#b8954b]/[0.06] p-3">
                    <p className="text-xs leading-7 text-gray-300">
                      <strong className="text-[#e2c47e]">
                        {isArabic ? "ملاحظة: " : "Note: "}
                      </strong>
                      {info.note}
                    </p>
                  </div>
                </div>

                <a
                  href={info.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#b8954b]/40 bg-[#b8954b]/10 px-4 py-3 text-sm font-semibold text-[#e2c47e] transition hover:bg-[#b8954b]/20"
                >
                  <span>{isArabic ? "متابعة الخبر من المصدر الرسمي" : "Follow the official release"}</span>
                  <span>↗</span>
                </a>

                <p className="text-center text-xs text-gray-500">
                  {isArabic ? "المصدر: " : "Source: "}
                  {info.sourceName}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-[#111713] p-4">
        <p className="text-xs leading-7 text-gray-400">
          {isArabic
            ? "ملاحظة تعليمية: السيناريوهات المعروضة احتمالات عامة وليست نتائج مؤكدة أو توصيات تداول. قد تختلف استجابة الأسواق بحسب توقعاتها والبيانات الأخرى والظروف الاقتصادية. العد التنازلي يعرض موعد الخبر فقط."
            : "Educational note: These scenarios are possibilities, not guaranteed outcomes or trading recommendations. Market reactions depend on expectations, other data and economic conditions. The countdown only shows the release time."}
        </p>
      </div>

      <p className="text-center text-xs text-gray-500">
        {isArabic ? "بيانات التقويم مقدمة من: " : "Calendar data provided by: "}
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
