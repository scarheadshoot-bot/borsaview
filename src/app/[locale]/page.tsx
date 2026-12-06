
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

export default async function HomePage({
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

  const sections = [
    {
      title: "أخبار",
      english: "News",
      image: "/images/news.png",
      href: "/news",
      scale: 0.92,
    },
    {
      title: "السوق الآن",
      english: "Markets Now",
      image: "/images/markets.png",
      href: "/markets",
      scale: 0.84,
    },
    {
      title: "أكاديمية التداول",
      english: "Trading Academy",
      image: "/images/academy.png",
      href: "/academy",
      scale: 0.88,
    },
    {
      title: "ابدأ التداول الآن",
      english: "Start Trading",
      image: "/images/Add%20start%20trading%20button.png",
      href: "/start-trading",
      scale: 0.88,
    },
  ];

  return (
    <main
      className="min-h-screen overflow-hidden bg-[#050505] text-[#F3F0E8]"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* TOP NAVIGATION */}

      <header className="relative z-20 border-b border-[#D7B65F]/20 bg-black/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2"
          >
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

      {/* HERO SECTION */}

      <section
        className="relative flex min-h-[370px] items-center overflow-hidden border-b border-[#D7B65F]/15 md:min-h-[440px]"
        style={{
          backgroundImage:
            "url('/images/Add%20background-main.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/75" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050505]" />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-3 px-6 py-7 md:gap-6 md:py-10 lg:grid-cols-2 lg:gap-12">

          {/* ORIGINAL LOGO - SMALLER DISPLAY */}

          <div className="flex items-center justify-center">
            <img
              src="/logo-full.png"
              alt="BorsaView Financial Markets"
              className="h-auto w-full max-w-[190px] object-contain drop-shadow-[0_0_25px_rgba(215,182,95,0.12)] md:max-w-[240px]"
            />
          </div>

          {/* HERO TEXT */}

          <div
            className={`flex flex-col ${
              isArabic ? "text-right" : "text-left"
            }`}
          >
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#D7B65F]">
              FINANCIAL MARKETS · ECONOMY · INSIGHT
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              {isArabic ? (
                <>
                  ما وراء الأرقام،
                  <span className="mt-2 block text-[#D7B65F]">
                    تبدأ الرؤية.
                  </span>
                </>
              ) : (
                <>
                  See Beyond
                  <span className="mt-2 block text-[#D7B65F]">
                    The Numbers.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
              {isArabic
                ? "من الأسواق العالمية إلى التحولات الاقتصادية، نمنحك مساحة لاكتشاف الصورة الأوسع."
                : "From global markets to economic transformations, discover a broader perspective."}
            </p>
          </div>
        </div>
      </section>

      {/* FOUR MAIN BUTTONS */}

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">

        <div
          className={`mb-8 ${
            isArabic ? "text-right" : "text-left"
          }`}
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#D7B65F]">
            EXPLORE BORSA VIEW
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            {isArabic
              ? "اكتشف عالم الأسواق"
              : "Explore Financial Markets"}
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            {isArabic
              ? "مساحات مختلفة لفهم الأسواق والاقتصاد من زوايا متعددة."
              : "Explore markets, financial news and trading education."}
          </p>
        </div>

        {/* UNIFORM BUTTON CONTAINERS */}

        <div className="mx-auto grid max-w-5xl grid-cols-1 justify-items-center gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-9">

          {sections.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={isArabic ? item.title : item.english}
              className="group flex h-[112px] w-full max-w-[420px] items-center justify-center transition duration-300 hover:-translate-y-1"
            >
              <img
                src={item.image}
                alt={isArabic ? item.title : item.english}
                className="h-full w-full object-contain drop-shadow-[0_8px_15px_rgba(0,0,0,0.5)] transition duration-300 group-hover:drop-shadow-[0_0_15px_rgba(215,182,95,0.25)]"
                style={{
                  transform: `scale(${item.scale})`,
                }}
              />
            </Link>
          ))}

        </div>
      </section>

      {/* INVESTMENT JOURNEY */}

      <section className="border-y border-[#D7B65F]/15 bg-[#0B0B0B] px-6 py-16 text-center md:py-20">

        <p className="mb-4 text-xs tracking-[0.3em] text-[#D7B65F]">
          BORSA VIEW
        </p>

        <h2 className="text-3xl font-bold md:text-4xl">
          {isArabic
            ? "ابدأ رحلة استثمارية"
            : "Begin Your Investment Journey"}
        </h2>

      </section>

      {/* FOOTER */}

      <footer className="bg-black px-6 py-9">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

          <div className="flex items-center gap-3">
            <img
              src="/logo-icon.png"
              alt=""
              className="h-7 w-7 object-contain"
            />

            <span className="font-bold tracking-wider text-[#D7B65F]">
              BorsaView
            </span>
          </div>

          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} BorsaView.{" "}
            {isArabic
              ? "جميع الحقوق محفوظة."
              : "All rights reserved."}
          </p>

        </div>
      </footer>
    </main>
  );
}
