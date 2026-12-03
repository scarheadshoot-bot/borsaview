
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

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

  const groups = [
    {
      number: "01",
      title: "الأخبار العالمية والأسواق",
      english: "GLOBAL FINANCIAL NEWS",
      description:
        "تابع آخر التطورات الاقتصادية والمالية والأحداث العالمية التي تؤثر في حركة الأسواق.",
      sources: [
        {
          name: "Reuters",
          logo: "REUTERS",
          description:
            "أخبار عاجلة وتقارير اقتصادية وسياسية وتأثير الأحداث العالمية على الأسواق.",
          tags: ["جميع الأسواق", "الدولار", "الذهب", "العملات"],
          url: "https://www.reuters.com/",
        },
        {
          name: "Bloomberg",
          logo: "Bloomberg",
          description:
            "أخبار المال والأعمال والشركات والأسواق المالية العالمية.",
          tags: ["الذهب", "الدولار", "اليورو", "الأسهم"],
          url: "https://www.bloomberg.com/",
        },
        {
          name: "CNBC",
          logo: "CNBC",
          description:
            "تغطية مستمرة للأسواق المالية والاقتصاد والشركات العالمية.",
          tags: ["الأسهم", "الدولار", "الذهب"],
          url: "https://www.cnbc.com/",
        },
      ],
    },
    {
      number: "02",
      title: "التحليلات والتوقعات",
      english: "MARKET ANALYSIS & FORECASTS",
      description:
        "مصادر متخصصة في قراءة الرسوم البيانية والتحليل الفني والأساسي والسيناريوهات المحتملة للأسعار.",
      sources: [
        {
          name: "FXStreet",
          logo: "FXStreet",
          description:
            "تحليلات فنية وأخبار وتوقعات لحركة العملات والذهب والأسواق.",
          tags: ["الذهب", "EUR/USD", "الدولار", "الفوركس"],
          url: "https://www.fxstreet.com/",
        },
        {
          name: "Trading Economics",
          logo: "TRADING ECONOMICS",
          description:
            "بيانات اقتصادية عالمية ومؤشرات وتوقعات تساعد على فهم اتجاه الاقتصاد والأسواق.",
          tags: ["الدولار", "اليورو", "الفائدة", "التضخم"],
          url: "https://tradingeconomics.com/",
        },
      ],
    },
    {
      number: "03",
      title: "الذهب والمعادن الثمينة",
      english: "GOLD & PRECIOUS METALS",
      description:
        "مصادر متخصصة لمتابعة أسعار الذهب والفضة وتحليل العوامل التي تؤثر في اتجاه المعادن الثمينة.",
      sources: [
        {
          name: "Kitco",
          logo: "KITCO",
          description:
            "أخبار الذهب والفضة وأسعار المعادن وتحليلات السوق والسيناريوهات الصاعدة والهابطة.",
          tags: ["الذهب", "الفضة", "المعادن"],
          url: "https://www.kitco.com/",
        },
        {
          name: "World Gold Council",
          logo: "WORLD GOLD COUNCIL",
          description:
            "أبحاث وتقارير عن سوق الذهب والطلب العالمي ومشتريات البنوك المركزية.",
          tags: ["الذهب", "الطلب العالمي", "البنوك المركزية"],
          url: "https://www.gold.org/goldhub",
        },
      ],
    },
    {
      number: "04",
      title: "البنوك المركزية والعملات",
      english: "CENTRAL BANKS & CURRENCIES",
      description:
        "تابع القرارات النقدية وأسعار الفائدة والسياسات الرسمية التي تؤثر في العملات العالمية.",
      sources: [
        {
          name: "Federal Reserve",
          logo: "FEDERAL RESERVE",
          description:
            "القرارات الرسمية للفائدة والسياسة النقدية الأمريكية والبيانات المتعلقة بالدولار.",
          tags: ["الدولار الأمريكي USD", "الفائدة", "التضخم"],
          url: "https://www.federalreserve.gov/",
        },
        {
          name: "European Central Bank",
          logo: "EUROPEAN CENTRAL BANK",
          description:
            "قرارات البنك المركزي الأوروبي والسياسة النقدية وبيانات منطقة اليورو.",
          tags: ["اليورو EUR", "الفائدة", "التضخم"],
          url: "https://www.ecb.europa.eu/",
        },
      ],
    },
  ];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-[#050505] text-[#F3F0E8]"
      style={{
        backgroundImage:
          "url('/images/Add%20background-main.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* DARK OVERLAY */}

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
                  className="whitespace-nowrap text-xs font-medium text-gray-300 transition hover:text-[#D7B65F]"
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

        <section className="mx-auto max-w-6xl px-6 pb-16 pt-20">

          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#D7B65F]">
            BORSA VIEW / NEWS & ANALYSIS
          </p>

          <h1 className="text-3xl font-bold leading-relaxed md:text-5xl">
            {isArabic
              ? "الأخبار والتحليلات العالمية"
              : "Global News & Analysis"}
          </h1>

          <div className="mt-6 h-[2px] w-20 bg-[#D7B65F]" />

          <p className="mt-7 max-w-3xl text-sm leading-9 text-gray-300 md:text-base">
            {isArabic
              ? "في عالم تتغير فيه الأسواق مع كل حدث، تصبح متابعة الأخبار وفهم التحليلات جزءاً أساسياً من قراءة المشهد الاقتصادي. هنا نجمع لك مجموعة من أبرز المصادر العالمية المتخصصة في الأخبار المالية والاقتصادية، وتحليل الأسواق وتوقعاتها، لتتابع الأحداث من مصادرها وتكوّن رؤيتك الخاصة."
              : "In a world where markets move with every event, following financial news and understanding market analysis are essential. Explore a collection of international sources covering financial news, market analysis and economic forecasts."}
          </p>

        </section>

        {/* SOURCE GROUPS */}

        <section className="mx-auto max-w-6xl px-6 pb-24">

          {groups.map((group) => (
            <section
              key={group.number}
              className="mb-20"
            >

              {/* GROUP HEADING */}

              <div className="mb-9">

                <div className="mb-3 flex items-center gap-3">

                  <span className="text-sm font-bold tracking-widest text-[#D7B65F]">
                    {group.number}
                  </span>

                  <div className="h-px flex-1 bg-[#D7B65F]/25" />

                </div>

                <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-[#D7B65F]/80">
                  {group.english}
                </p>

                <h2 className="text-xl font-bold md:text-2xl">
                  {isArabic ? group.title : group.english}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-8 text-gray-400">
                  {group.description}
                </p>

              </div>

              {/* SOURCE CARDS */}

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                {group.sources.map((source) => (

                  <article
                    key={source.name}
                    className="flex flex-col"
                  >

                    {/* LOGO BUTTON */}

                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${source.name}`}
                      title={`Visit ${source.name}`}
                      className="group flex h-[125px] w-full items-center justify-center rounded-xl border border-[#D7B65F]/50 bg-black/80 px-5 shadow-[0_8px_25px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-1 hover:border-[#D7B65F] hover:bg-[#15120B] hover:shadow-[0_0_22px_rgba(215,182,95,0.16)]"
                    >

                      <span className="text-center text-xl font-bold tracking-wider text-[#D7B65F] transition group-hover:text-[#F1D58B]">
                        {source.logo}
                      </span>

                    </a>

                    {/* SOURCE NAME */}

                    <h3 className="mt-5 text-base font-bold text-[#D7B65F]">
                      {source.name}
                    </h3>

                    {/* DESCRIPTION */}

                    <p className="mt-3 min-h-[78px] text-sm leading-7 text-gray-300">
                      {source.description}
                    </p>

                    {/* ASSET TAGS */}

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

                    {/* SOURCE LINK */}

                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 w-fit text-xs text-gray-400 transition hover:text-[#D7B65F]"
                    >
                      {isArabic
                        ? "الموقع الرسمي ↗"
                        : "Official Website ↗"}
                    </a>

                  </article>

                ))}

              </div>

              {/* SECTION DIVIDER */}

              <div className="mt-16 h-px bg-gradient-to-r from-transparent via-[#D7B65F]/50 to-transparent" />

            </section>
          ))}

        </section>

        {/* IMPORTANT NOTE */}

        <section className="mx-auto max-w-6xl px-6 pb-20">

          <div className="border border-[#D7B65F]/20 bg-black/60 p-6 md:p-8">

            <p className="mb-3 text-xs font-bold tracking-widest text-[#D7B65F]">
              BORSA VIEW / NOTE
            </p>

            <h2 className="text-lg font-bold">
              {isArabic
                ? "ملاحظة للمتابع"
                : "Important Notice"}
            </h2>

            <p className="mt-4 text-sm leading-8 text-gray-400">
              {isArabic
                ? "تعرض هذه الصفحة روابط لمصادر ومؤسسات خارجية مستقلة. تختلف طبيعة المعلومات والتحليلات والتوقعات من مصدر إلى آخر، وقد تكون بعض البيانات أو المقالات متاحة باشتراك مدفوع. الآراء والتوقعات المنشورة لا تمثل ضماناً لاتجاه الأسعار أو توصية استثمارية."
                : "This page links to independent external sources. Information, analysis and forecasts vary by provider, and some content may require a paid subscription. Published opinions and forecasts do not guarantee future price movements or constitute investment recommendations."}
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
