
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import EconomicCalendar from "@/components/EconomicCalendar";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isArabic = locale === "ar";

  const navigation = [
    { ar: "الرئيسية", en: "Home", href: "/" },
    { ar: "الأسواق", en: "Markets", href: "/markets" },
    { ar: "الذهب", en: "Gold", href: "/gold" },
    { ar: "العملات", en: "Currencies", href: "/currencies" },
    { ar: "الأخبار والتحليلات", en: "News & Analysis", href: "/news" },
    { ar: "أكاديمية التداول", en: "Trading Academy", href: "/academy" },
    { ar: "الاقتصاد", en: "Economy", href: "/economy" },
  ];

  const markets = [
    {
      number: "01",
      symbol: "XAU / USD",
      title: "الذهب",
      english: "GOLD",
      description: "تابع العوامل المؤثرة في أسعار الذهب، وتحركات الدولار والفائدة والطلب على المعدن الأصفر.",
      enDescription: "Follow the factors affecting gold, including the US Dollar, interest rates and market demand.",
      news: "https://www.kitco.com/news",
      analysis: "https://www.fxstreet.com/analysis",
      chart: "https://www.tradingview.com/symbols/XAUUSD/ideas/",
    },
    {
      number: "02",
      symbol: "DXY",
      title: "مؤشر الدولار",
      english: "US DOLLAR INDEX",
      description: "تابع قوة الدولار الأمريكي وضعفه، والعوامل التي تؤثر في قيمته أمام العملات الرئيسية.",
      enDescription: "Follow the strength and weakness of the US Dollar against major currencies.",
      news: "https://www.fxstreet.com/currencies/us-dollar",
      analysis: "https://www.fxstreet.com/analysis",
      chart: "https://www.tradingview.com/symbols/TVC-DXY/ideas/",
    },
    {
      number: "03",
      symbol: "EUR / USD",
      title: "اليورو مقابل الدولار",
      english: "EURO / US DOLLAR",
      description: "أخبار وتحليلات اليورو والدولار، وقرارات الفائدة الأمريكية والأوروبية وتأثيرها على الزوج.",
      enDescription: "News and analysis covering the Euro, US Dollar and their central bank policies.",
      news: "https://www.fxstreet.com/currencies/eurusd",
      analysis: "https://www.fxstreet.com/analysis",
      chart: "https://www.tradingview.com/symbols/EURUSD/ideas/",
    },
    {
      number: "04",
      symbol: "GBP / USD",
      title: "الجنيه الإسترليني مقابل الدولار",
      english: "BRITISH POUND / US DOLLAR",
      description: "تابع تحركات الجنيه الإسترليني مقابل الدولار وأهم البيانات والقرارات المؤثرة في الزوج.",
      enDescription: "Follow Sterling against the US Dollar and the key events influencing the pair.",
      news: "https://www.fxstreet.com/currencies/gbpusd",
      analysis: "https://www.fxstreet.com/analysis",
      chart: "https://www.tradingview.com/symbols/GBPUSD/ideas/",
    },
  ];

  const sources = [
    {
      number: "01",
      name: "FXStreet",
      logo: "FXStreet",
      description: "أخبار الفوركس والذهب والدولار، مع تحليلات فنية وتوقعات يومية وأسبوعية للعملات الرئيسية.",
      enDescription: "Forex and gold news, technical analysis and daily and weekly currency forecasts.",
      tags: ["الذهب", "الدولار", "EUR/USD", "GBP/USD"],
      url: "https://www.fxstreet.com/",
    },
    {
      number: "02",
      name: "Kitco News",
      logo: "KITCO",
      description: "مصدر متخصص في أخبار الذهب والمعادن الثمينة، مع تقارير عن العوامل التي تحرك أسعارها.",
      enDescription: "Specialized gold and precious metals news, with reports on market-moving factors.",
      tags: ["الذهب", "الفضة", "المعادن"],
      url: "https://www.kitco.com/news",
    },
    {
      number: "03",
      name: "TradingView",
      logo: "TradingView",
      description: "أفكار وتحليلات فنية ورسوم بيانية ينشرها محللون ومستخدمون للأسواق المختلفة.",
      enDescription: "Technical ideas, charts and market analysis published by traders and analysts.",
      tags: ["التحليل الفني", "الشارتات", "العملات"],
      url: "https://www.tradingview.com/ideas/",
    },
  ];

  const events = [
    {
      title: "قرارات أسعار الفائدة",
      english: "INTEREST RATE DECISIONS",
      description: "قرارات الاحتياطي الفيدرالي والبنك المركزي الأوروبي وبنك إنجلترا.",
      enDescription: "Federal Reserve, European Central Bank and Bank of England decisions.",
      impact: "الدولار والذهب واليورو والإسترليني",
      enImpact: "USD, Gold, EUR and GBP",
    },
    {
      title: "بيانات التضخم",
      english: "INFLATION DATA",
      description: "مؤشر أسعار المستهلكين والمنتجين وتأثيرهما المحتمل على توقعات الفائدة.",
      enDescription: "Consumer and producer price data and their potential impact on rate expectations.",
      impact: "الدولار والذهب والعملات",
      enImpact: "USD, Gold and currencies",
    },
    {
      title: "بيانات الوظائف الأمريكية",
      english: "US EMPLOYMENT DATA",
      description: "بيانات التوظيف والبطالة والأجور التي قد تؤثر في الدولار وتوقعات الفائدة.",
      enDescription: "Employment, unemployment and wage data that may affect the Dollar and rate expectations.",
      impact: "الدولار والذهب",
      enImpact: "USD and Gold",
    },
  ];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-[#050505] text-[#F3F0E8]"
      style={{
        backgroundImage: "url('/images/Add%20background-main.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/85" />

      <div className="relative z-10">

        {/* HEADER */}

        <header className="border-b border-[#D7B65F]/20 bg-black/95">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">

            <Link href="/" className="flex shrink-0 items-center gap-2">
              <img
                src="/logo-icon.png"
                alt="BorsaView"
                className="h-9 w-9 object-contain"
              />
              <span className="text-xl font-bold tracking-wider text-[#D7B65F]">
                BorsaView
              </span>
            </Link>

            <nav className="hidden items-center gap-5 lg:flex">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-xs font-medium transition hover:text-[#D7B65F] ${
                    item.href === "/news"
                      ? "text-[#D7B65F]"
                      : "text-gray-300"
                  }`}
                >
                  {isArabic ? item.ar : item.en}
                </Link>
              ))}
            </nav>

            <Link
              href={isArabic ? "/en" : "/ar"}
              className="shrink-0 rounded-md border border-[#D7B65F]/40 px-3 py-2 text-xs text-[#D7B65F] transition hover:bg-[#D7B65F] hover:text-black"
            >
              {isArabic ? "English" : "العربية"}
            </Link>
          </div>
        </header>

        {/* INTRODUCTION */}

        <section className="mx-auto max-w-6xl px-6 pb-14 pt-20">

          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#D7B65F]">
            BORSA VIEW / TRADING NEWS
          </p>

          <h1 className="text-3xl font-bold leading-relaxed md:text-5xl">
            {isArabic
              ? "ما الذي يحرك الأسواق؟"
              : "What Moves The Markets?"}
          </h1>

          <div className="mt-6 h-[2px] w-20 bg-[#D7B65F]" />

          <p className="mt-7 max-w-3xl text-sm leading-9 text-gray-300 md:text-base">
            {isArabic
              ? "الأخبار التي تهم المتداول فقط. تابع الأحداث المؤثرة في الذهب والدولار والعملات الرئيسية، واكتشف التحليلات الفنية والتوقعات التي تساعدك على فهم تحركات السوق."
              : "The news that matters to traders. Follow events affecting Gold, the US Dollar and major currencies, alongside technical analysis and market forecasts."}
          </p>

        </section>

        {/* LIVE ECONOMIC CALENDAR */}

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <EconomicCalendar locale={locale} />
        </section>

        {/* MARKET SECTIONS */}

        <section className="mx-auto max-w-6xl px-6 pb-16">

          <div className="mb-9">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-[#D7B65F]/80">
              MARKETS / 01
            </p>

            <h2 className="text-2xl font-bold">
              {isArabic ? "الأخبار حسب السوق" : "News By Market"}
            </h2>

            <p className="mt-3 text-sm leading-8 text-gray-400">
              {isArabic
                ? "اختر السوق الذي تريد متابعته للوصول إلى أخباره وتحليلاته."
                : "Choose a market to explore its news and analysis."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {markets.map((market) => (
              <article
                key={market.number}
                className="rounded-xl border border-[#D7B65F]/25 bg-black/75 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D7B65F]/70 hover:bg-[#100E09]"
              >

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-[#D7B65F]">
                    {market.number}
                  </span>

                  <span className="rounded-md border border-[#D7B65F]/30 px-3 py-1 text-xs font-semibold text-[#D7B65F]">
                    {market.symbol}
                  </span>
                </div>

                <p className="mb-2 text-[10px] tracking-[0.25em] text-gray-500">
                  {market.english}
                </p>

                <h3 className="text-xl font-bold text-[#D7B65F]">
                  {isArabic ? market.title : market.english}
                </h3>

                <p className="mt-4 min-h-[72px] text-sm leading-7 text-gray-300">
                  {isArabic ? market.description : market.enDescription}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2">

                  <a
                    href={market.news}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#D7B65F]/30 bg-black px-2 py-3 text-center text-[11px] text-gray-300 transition hover:border-[#D7B65F] hover:text-[#D7B65F]"
                  >
                    {isArabic ? "الأخبار ↗" : "News ↗"}
                  </a>

                  <a
                    href={market.analysis}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#D7B65F]/30 bg-black px-2 py-3 text-center text-[11px] text-gray-300 transition hover:border-[#D7B65F] hover:text-[#D7B65F]"
                  >
                    {isArabic ? "التحليل ↗" : "Analysis ↗"}
                  </a>

                  <a
                    href={market.chart}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#D7B65F]/30 bg-black px-2 py-3 text-center text-[11px] text-gray-300 transition hover:border-[#D7B65F] hover:text-[#D7B65F]"
                  >
                    {isArabic ? "الأفكار ↗" : "Ideas ↗"}
                  </a>

                </div>

              </article>
            ))}

          </div>
        </section>

        {/* ANALYSIS SOURCES */}

        <section className="mx-auto max-w-6xl px-6 pb-16">

          <div className="mb-9">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-sm font-bold tracking-widest text-[#D7B65F]">
                02
              </span>
              <div className="h-px flex-1 bg-[#D7B65F]/25" />
            </div>

            <p className="mb-3 text-[10px] tracking-[0.25em] text-[#D7B65F]/80">
              ANALYSIS & FORECASTS
            </p>

            <h2 className="text-2xl font-bold">
              {isArabic ? "التحليلات والتوقعات" : "Analysis & Forecasts"}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-8 text-gray-400">
              {isArabic
                ? "مصادر متخصصة لمتابعة التحليل الفني والأساسي والسيناريوهات المحتملة لحركة الأسعار."
                : "Specialized sources for technical and fundamental analysis and possible market scenarios."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {sources.map((source) => (
              <article
                key={source.number}
                className="flex flex-col rounded-xl border border-[#D7B65F]/25 bg-black/75 p-6 transition duration-300 hover:border-[#D7B65F]/70"
              >

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[100px] items-center justify-center rounded-lg border border-[#D7B65F]/40 bg-black px-4 transition hover:bg-[#15120B]"
                >
                  <span className="text-center text-xl font-bold tracking-wider text-[#D7B65F]">
                    {source.logo}
                  </span>
                </a>

                <h3 className="mt-5 text-base font-bold text-[#D7B65F]">
                  {source.name}
                </h3>

                <p className="mt-3 min-h-[90px] text-sm leading-7 text-gray-300">
                  {isArabic ? source.description : source.enDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {source.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D7B65F]/25 bg-black/40 px-3 py-1 text-[10px] text-[#D7B65F]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-fit text-xs text-gray-400 transition hover:text-[#D7B65F]"
                >
                  {isArabic ? "عرض التحليلات والموقع ↗" : "Visit Source ↗"}
                </a>

              </article>
            ))}

          </div>
        </section>

        {/* ECONOMIC EVENTS */}

        <section className="mx-auto max-w-6xl px-6 pb-20">

          <div className="mb-9">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-sm font-bold tracking-widest text-[#D7B65F]">
                03
              </span>
              <div className="h-px flex-1 bg-[#D7B65F]/25" />
            </div>

            <p className="mb-3 text-[10px] tracking-[0.25em] text-[#D7B65F]/80">
              MARKET MOVING EVENTS
            </p>

            <h2 className="text-2xl font-bold">
              {isArabic ? "أحداث تحرك الأسعار" : "Events That Move Markets"}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-8 text-gray-400">
              {isArabic
                ? "أهم البيانات والقرارات التي يراقبها المتداولون، مع توضيح الأسواق التي قد تتأثر بها."
                : "Key releases and decisions watched by traders, with the markets they may affect."}
            </p>
          </div>

          <div className="space-y-4">

            {events.map((event, index) => (
              <article
                key={event.english}
                className="flex flex-col gap-4 rounded-lg border border-[#D7B65F]/20 bg-black/70 p-5 md:flex-row md:items-center md:justify-between"
              >

                <div className="flex items-start gap-4">

                  <span className="pt-1 text-sm font-bold text-[#D7B65F]">
                    0{index + 1}
                  </span>

                  <div>
                    <p className="mb-2 text-[10px] tracking-widest text-gray-500">
                      {event.english}
                    </p>

                    <h3 className="font-bold text-[#D7B65F]">
                      {isArabic ? event.title : event.english}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-300">
                      {isArabic ? event.description : event.enDescription}
                    </p>
                  </div>

                </div>

                <div className="shrink-0 md:min-w-[190px]">
                  <p className="mb-2 text-[10px] text-gray-500">
                    {isArabic ? "الأسواق المتأثرة المحتملة" : "Potentially Affected"}
                  </p>

                  <p className="text-xs text-[#D7B65F]">
                    {isArabic ? event.impact : event.enImpact}
                  </p>
                </div>

              </article>
            ))}

          </div>

          <a
            href="https://www.fxstreet.com/economic-calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-md border border-[#D7B65F]/40 px-5 py-3 text-xs text-[#D7B65F] transition hover:bg-[#D7B65F] hover:text-black"
          >
            {isArabic
              ? "عرض التقويم الاقتصادي ↗"
              : "View Economic Calendar ↗"}
          </a>

        </section>

        {/* NOTE */}

        <section className="mx-auto max-w-6xl px-6 pb-20">

          <div className="border border-[#D7B65F]/20 bg-black/70 p-6 md:p-8">

            <p className="mb-3 text-xs font-bold tracking-widest text-[#D7B65F]">
              BORSA VIEW / NOTE
            </p>

            <h2 className="text-lg font-bold">
              {isArabic ? "ملاحظة للمتداول" : "Trader's Note"}
            </h2>

            <p className="mt-4 text-sm leading-8 text-gray-400">
              {isArabic
                ? "الأخبار والتحليلات المعروضة تقود إلى مصادر خارجية مستقلة. التأثير المحتمل للأخبار ليس نتيجة مؤكدة، وقد تتحرك الأسعار بعكس التوقعات. التحليلات ليست ضماناً للربح أو توصية تداول."
                : "News and analysis link to independent external sources. Market reactions are not guaranteed and prices may move against expectations. Analysis does not guarantee profits or constitute trading advice."}
            </p>

          </div>

        </section>

        {/* FOOTER */}

        <footer className="border-t border-[#D7B65F]/15 bg-black px-6 py-9">

          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

            <Link href="/" className="flex items-center gap-3">
              <img
                src="/logo-icon.png"
                alt=""
                className="h-7 w-7 object-contain"
              />

              <span className="font-bold tracking-wider text-[#D7B65F]">
                BorsaView
              </span>
            </Link>

            <p className="text-center text-xs text-gray-500">
              © {new Date().getFullYear()} BorsaView.{" "}
              {isArabic
                ? "جميع الحقوق محفوظة."
                : "All rights reserved."}
            </p>

          </div>

        </footer>

      </div>
    </main>
  );
}
