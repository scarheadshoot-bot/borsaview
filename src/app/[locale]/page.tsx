
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

type Props = {
  params: Promise<{ locale: string }>;
};

type IconName = "markets" | "news" | "trading" | "academy";

function SectionIcon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 48 48"
      className="h-10 w-10 md:h-12 md:w-12"
      {...common}
      aria-hidden="true"
    >
      {name === "markets" && (
        <>
          <path d="M6 40h36" />
          <path d="M10 34V23h7v11M21 34V15h7v19M32 34V7h7v27" />
          <path d="m9 17 10-7 8 2L39 3" />
          <path d="M31 3h8v8" />
        </>
      )}

      {name === "news" && (
        <>
          <rect x="7" y="5" width="34" height="38" rx="3" />
          <path d="M14 13h20M14 20h20M14 27h8M14 34h20" />
          <path d="M27 25h7v5h-7z" />
        </>
      )}

      {name === "trading" && (
        <>
          <rect x="5" y="6" width="38" height="27" rx="3" />
          <path d="M13 40h22M24 33v7" />
          <path d="m12 25 8-8 7 4 10-11" />
          <path d="M30 10h7v7" />
        </>
      )}

      {name === "academy" && (
        <>
          <path d="m4 17 20-10 20 10-20 10L4 17Z" />
          <path d="M12 22v11c7 6 17 6 24 0V22" />
          <path d="M44 17v15" />
          <circle cx="44" cy="35" r="2" />
        </>
      )}
    </svg>
  );
}

export default async function HomePage({ params }: Props) {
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

  const sections: {
    title: string;
    english: string;
    description: string;
    descriptionEn: string;
    href: string;
    number: string;
    icon: IconName;
  }[] = [
    {
      title: "الأسواق",
      english: "Markets",
      description: "اكتشف حركة الأسواق العالمية وتابع الأسعار لحظة بلحظة.",
      descriptionEn:
        "Discover global market movements and follow prices in real time.",
      href: "/markets",
      number: "01",
      icon: "markets",
    },
    {
      title: "الأخبار",
      english: "News & Analysis",
      description: "أهم الأخبار والتحليلات المالية والاقتصادية.",
      descriptionEn:
        "Explore important financial and economic news and analysis.",
      href: "/news",
      number: "02",
      icon: "news",
    },
    {
      title: "ابدأ التداول",
      english: "Start Trading",
      description: "خطوتك الأولى نحو عالم التداول الاحترافي.",
      descriptionEn:
        "Take your first step into the world of professional trading.",
      href: "/start-trading",
      number: "03",
      icon: "trading",
    },
    {
      title: "أكاديمية التداول",
      english: "Trading Academy",
      description: "تعلم وتطور بمعرفة أعمق في عالم الأسواق.",
      descriptionEn:
        "Learn and develop deeper knowledge of financial markets.",
      href: "/academy",
      number: "04",
      icon: "academy",
    },
  ];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#050505] text-[#F1EEE7]"
    >
      {/* HEADER */}

      <header className="relative z-30 border-b border-[#B69A68]/20 bg-black/95">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 lg:px-8">

          {/* MOBILE MENU */}

          <details className="group relative xl:hidden">
            <summary
              aria-label={isArabic ? "فتح القائمة" : "Open navigation"}
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-[#B69A68]/35 text-[#D0B47D] transition hover:bg-[#B69A68]/10 [&::-webkit-details-marker]:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>

            <div
              className={`absolute top-14 z-50 w-64 overflow-hidden rounded-xl border border-[#B69A68]/40 bg-[#0B0B0B] p-2 shadow-2xl ${
                isArabic ? "right-0" : "left-0"
              }`}
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-lg px-4 py-3 text-sm transition hover:bg-[#B69A68]/10 hover:text-[#D0B47D] ${
                    item.href === "/"
                      ? "font-semibold text-[#D0B47D]"
                      : "text-gray-300"
                  }`}
                >
                  {isArabic ? item.ar : item.en}
                </Link>
              ))}
            </div>
          </details>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-5 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] text-gray-300 transition hover:text-[#C4A875]"
              >
                {isArabic ? item.ar : item.en}
              </Link>
            ))}
          </nav>

          {/* BRAND */}

          <Link href="/" className="flex shrink-0 items-center gap-2">
            <img
              src="/logo-icon.png"
              alt="BorsaView"
              className="h-9 w-9 object-contain"
            />

            <span className="text-xl font-semibold tracking-wider text-[#C4A875]">
              BorsaView
            </span>
          </Link>

          {/* LANGUAGE */}

          <Link
            href={isArabic ? "/en" : "/ar"}
            className="shrink-0 rounded-full border border-[#B69A68]/50 px-4 py-2 text-xs text-[#D0B47D] transition hover:bg-[#B69A68]/10"
          >
            {isArabic ? "English" : "العربية"}
          </Link>
        </div>
      </header>

      {/* MAIN LUXURY FRAME */}

      <section className="mx-auto max-w-[1500px] px-3 py-5 sm:px-6 sm:py-8 md:px-8 lg:px-10">

        <div className="relative overflow-hidden rounded-[18px] border border-[#A78B5D]/60 bg-gradient-to-br from-[#15130F] via-[#090909] to-[#11100D] shadow-[0_20px_80px_rgba(0,0,0,0.65)] md:rounded-[22px]">

          {/* INNER HEADER */}

          <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[#B69A68]/15 px-4 py-4 sm:px-8 md:px-10 md:py-5">

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold tracking-[0.25em] text-[#C4A875] sm:text-base">
                BORSA<span className="text-white">VIEW</span>
              </span>

              <span className="hidden h-px w-10 bg-[#B69A68]/50 sm:block md:w-20" />
            </div>

            <span className="hidden text-[10px] tracking-[0.2em] text-gray-500 md:block">
              FINANCIAL MARKETS · ECONOMY · INSIGHT
            </span>

            <Link
              href="/markets"
              className="rounded-full border border-[#B69A68]/60 px-3 py-2 text-[11px] text-[#D0B47D] transition hover:bg-[#B69A68]/10 sm:px-4 sm:text-xs"
            >
              {isArabic ? "استكشف الأسواق" : "Explore Markets"}
            </Link>
          </div>

          {/* HERO */}

          <div className="relative min-h-[570px] overflow-hidden sm:min-h-[600px] md:min-h-[490px] lg:min-h-[510px]">

            {/* BACKGROUND */}

            <div
              className="absolute inset-0 opacity-55"
              style={{
                backgroundImage:
                  "url('/images/Add%20background-main.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/35 to-black/80" />

            {/* HERO TEXT */}

            <div
              className={`relative z-10 px-6 pt-12 pb-40 sm:px-10 sm:pt-16 md:px-12 md:pb-36 lg:max-w-[72%] lg:px-14 lg:pt-16 lg:pb-28 ${
                isArabic ? "text-right" : "text-left"
              }`}
            >
              <p className="mb-4 text-[10px] font-medium tracking-[0.3em] text-[#C4A875] sm:text-xs">
                FINANCIAL MARKETS · ECONOMY · INSIGHT
              </p>

              <h1 className="text-4xl font-semibold leading-[1.4] tracking-tight sm:text-5xl md:text-6xl">
                {isArabic ? (
                  <>
                    ما وراء الأرقام
                    <span className="block text-[#C5A875]">
                      تبدأ الرؤية
                    </span>
                  </>
                ) : (
                  <>
                    See Beyond
                    <span className="block text-[#C5A875]">
                      The Numbers
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-8 text-gray-300 sm:text-base md:text-lg">
                {isArabic
                  ? "من الأسواق العالمية إلى التحليلات المتقدمة، منصة احترافية تمنحك رؤية أوسع لاتخاذ قرارات أفضل."
                  : "From global markets to advanced analysis, discover a professional platform designed to give you a broader perspective."}
              </p>

              <Link
                href="/markets"
                className="mt-7 inline-flex items-center gap-4 rounded-full border border-[#B69A68]/70 px-5 py-3 text-sm text-[#D0B47D] transition duration-300 hover:bg-[#B69A68]/10 sm:px-6"
              >
                {isArabic ? "اكتشف الأسواق" : "Explore Markets"}
                <span aria-hidden="true">
                  {isArabic ? "←" : "→"}
                </span>
              </Link>
            </div>

            {/* LOGO IN THE EMPTY CORNER */}

            <div
              className={`pointer-events-none absolute bottom-7 z-10 flex items-end ${
                isArabic ? "left-5 sm:left-8 md:left-10" : "right-5 sm:right-8 md:right-10"
              }`}
            >
              <img
                src="/logo-full.png"
                alt="BorsaView"
                className="h-auto w-[105px] object-contain opacity-90 drop-shadow-[0_0_25px_rgba(182,154,104,0.15)] sm:w-[150px] md:w-[190px] lg:w-[260px]"
              />
            </div>

          </div>

          {/* GOLD DIVIDER */}

          <div className="mx-5 h-px bg-gradient-to-r from-transparent via-[#B69A68]/40 to-transparent sm:mx-10" />

          {/* FEATURE CARDS */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

            {sections.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                aria-label={isArabic ? item.title : item.english}
                className={`
                  group relative flex min-h-[205px] flex-col items-center justify-center px-5 py-9 text-center
                  transition duration-300 hover:bg-[#B69A68]/[0.045]
                  md:min-h-[225px] md:py-10
                  ${index > 0 ? "border-t border-[#B69A68]/20" : ""}
                  ${index % 2 === 1 ? "sm:border-s" : ""}
                  ${index >= 2 ? "sm:border-t" : "sm:border-t-0"}
                  lg:border-t-0 lg:border-s lg:border-[#B69A68]/25
                  lg:first:border-s-0
                `}
              >

                {/* NUMBER */}

                <span className="absolute top-5 text-[10px] tracking-[0.25em] text-[#B69A68]/55">
                  {item.number}
                </span>

                {/* ICON */}

                <div className="mb-4 text-[#C4A875] transition duration-300 group-hover:-translate-y-1 group-hover:text-[#D5BB8C]">
                  <SectionIcon name={item.icon} />
                </div>

                {/* TITLE */}

                <h2 className="text-lg font-medium text-[#D2B783] transition group-hover:text-[#E4D1A8] md:text-xl">
                  {isArabic ? item.title : item.english}
                </h2>

                {/* DESCRIPTION */}

                <p className="mt-3 max-w-[230px] text-xs leading-6 text-gray-400 md:text-sm">
                  {isArabic ? item.description : item.descriptionEn}
                </p>

                {/* SUBTLE ACCENT */}

                <span className="mt-5 h-px w-14 bg-gradient-to-r from-transparent via-[#B69A68]/60 to-transparent transition-all duration-300 group-hover:w-24" />

              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* INVESTMENT JOURNEY */}

      <section className="mx-auto max-w-[1500px] px-5 pb-12 sm:px-8 md:pb-16">
        <div className="border-t border-[#B69A68]/15 pt-9 text-center">
          <p className="mb-3 text-[10px] tracking-[0.35em] text-[#B69A68]">
            BORSA VIEW
          </p>

          <h2 className="text-2xl font-medium text-[#E8E4DC] md:text-3xl">
            {isArabic
              ? "ابدأ رحلة استثمارية"
              : "Begin Your Investment Journey"}
          </h2>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-[#B69A68]/15 bg-black px-6 py-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 md:flex-row">

          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo-icon.png"
              alt=""
              className="h-8 w-8 object-contain"
            />

            <span className="font-semibold tracking-wider text-[#C4A875]">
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
    </main>
  );
}
