h
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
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

  const cards = [
    {
      title: "الأسواق",
      subtitle: "Markets",
      description: "تابع حركة الأسواق المالية وأهم أزواج العملات.",
      descriptionEn: "Follow financial markets and major currency pairs.",
      image: "/images/markets.png",
      href: "/markets",
    },
    {
      title: "الأخبار والتحليلات",
      subtitle: "News & Analysis",
      description: "تابع أهم الأخبار الاقتصادية وتأثيرها على الأسواق.",
      descriptionEn: "Follow important economic news and market analysis.",
      image: "/images/news.png",
      href: "/news",
    },
    {
      title: "ابدأ رحلة استثمارية",
      subtitle: "Start Trading",
      description: "اكتشف الخطوات الأولى لفهم عالم الأسواق المالية.",
      descriptionEn: "Discover the first steps to understanding financial markets.",
      image: "/images/Add%20start%20trading%20button.png",
      href: "/contact",
    },
    {
      title: "أكاديمية التداول",
      subtitle: "Trading Academy",
      description: "تعلم أساسيات التداول والاستراتيجيات وإدارة المال.",
      descriptionEn: "Learn trading basics, strategies and money management.",
      image: "/images/academy.png",
      href: "/academy",
    },
  ];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-black text-[#F3F0E8]"
      style={{
        backgroundImage: "url('/images/Add%20background-main.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="min-h-screen bg-black/75">

        {/* HEADER */}
        <header className="sticky top-0 z-50 border-b border-[#D7B65F]/20 bg-[#050505]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

            <Link href="/" className="flex shrink-0 items-center gap-2">
              <img
                src="/logo-icon.png"
                alt="BorsaView"
                className="h-8 w-8 object-contain"
              />
              <span className="text-lg font-bold tracking-wide text-[#D7B65F] sm:text-xl">
                BorsaView
              </span>
            </Link>

            <nav className="hidden items-center gap-4 xl:flex">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap text-[11px] font-medium text-gray-300 transition hover:text-[#D7B65F]"
                >
                  {isArabic ? item.ar : item.en}
                </Link>
              ))}
            </nav>

            <Link
              href={isArabic ? "/en" : "/ar"}
              className="shrink-0 rounded-md border border-[#D7B65F]/40 px-3 py-2 text-[10px] text-[#D7B65F] transition hover:bg-[#D7B65F] hover:text-black"
            >
              {isArabic ? "English" : "العربية"}
            </Link>
          </div>

          <nav className="flex gap-5 overflow-x-auto border-t border-white/5 px-4 py-2 xl:hidden">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-[10px] text-gray-400 transition hover:text-[#D7B65F]"
              >
                {isArabic ? item.ar : item.en}
              </Link>
            ))}
          </nav>
        </header>

        {/* HERO */}
        <section
          className="relative flex min-h-[490px] items-center justify-center bg-cover bg-center px-5 py-20 text-center sm:min-h-[570px]"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(0,0,0,.35), rgba(0,0,0,.82)), url('/images/Add%20background-main.png')",
          }}
        >
          <div className="relative z-10 mx-auto max-w-4xl">

            <img
              src="/logo-full.png"
              alt="BorsaView"
              className="mx-auto mb-8 max-h-24 max-w-[230px] object-contain sm:max-h-28"
            />

            <p className="mb-4 text-[10px] font-semibold tracking-[0.35em] text-[#D7B65F] sm:text-xs">
              BORSA VIEW
            </p>

            <h1 className="text-3xl font-bold leading-relaxed text-white sm:text-5xl md:text-6xl">
              {isArabic ? (
                <>
                  ما وراء الأرقام
                  <span className="block text-[#D7B65F]">
                    تبدأ الرؤية
                  </span>
                </>
              ) : (
                <>
                  See Beyond
                  <span className="block text-[#D7B65F]">
                    The Numbers
                  </span>
                </>
              )}
            </h1>

            <div className="mx-auto mt-7 h-[2px] w-20 bg-[#D7B65F]" />

            <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-300 sm:text-base">
              {isArabic
                ? "رؤية أوضح للأسواق المالية، ومعرفة تساعدك على فهم حركة المال."
                : "A clearer view of financial markets and knowledge to understand the movement of money."}
            </p>

            <Link
              href="/markets"
              className="mt-9 inline-flex items-center justify-center rounded-md border border-[#D7B65F] bg-[#D7B65F] px-8 py-3 text-xs font-bold text-black transition hover:bg-transparent hover:text-[#D7B65F]"
            >
              {isArabic ? "ابدأ رحلة استثمارية" : "Begin Your Investment Journey"}
            </Link>
          </div>
        </section>

        {/* FOUR MAIN CARDS */}
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.3em] text-[#D7B65F]">
              EXPLORE BORSA VIEW
            </p>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {isArabic ? "اكتشف عالم الأسواق" : "Explore the Markets"}
            </h2>

            <div className="mx-auto mt-5 h-[2px] w-16 bg-[#D7B65F]" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#D7B65F]/25 bg-black/75 transition duration-300 hover:-translate-y-1 hover:border-[#D7B65F]/70 hover:shadow-[0_0_25px_rgba(215,182,95,0.12)]"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#080808]">
                  <img
                    src={card.image}
                    alt={isArabic ? card.title : card.subtitle}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col border-t border-[#D7B65F]/15 p-4 text-center">
                  <span className="mb-2 text-[9px] tracking-[0.2em] text-[#D7B65F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-base font-bold text-white transition group-hover:text-[#D7B65F]">
                    {isArabic ? card.title : card.subtitle}
                  </h3>

                  <p className="mt-3 text-[11px] leading-7 text-gray-400">
                    {isArabic ? card.description : card.descriptionEn}
                  </p>

                  <span className="mt-5 text-[10px] font-semibold text-[#D7B65F]">
                    {isArabic ? "اكتشف المزيد ←" : "Explore More →"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* INVESTMENT JOURNEY */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="relative overflow-hidden rounded-xl border border-[#D7B65F]/25 bg-black/80 px-6 py-12 text-center sm:px-12">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] text-[#D7B65F]">
              BORSA VIEW / YOUR NEXT STEP
            </p>

            <h2 className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
              {isArabic
                ? "ابدأ رحلتك في فهم الأسواق"
                : "Begin Your Investment Journey"}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400">
              {isArabic
                ? "اكتشف الأسواق، تابع الأخبار، ووسّع معرفتك بعالم المال والتداول."
                : "Explore markets, follow the news and expand your knowledge of finance and trading."}
            </p>

            <Link
              href="/markets"
              className="mt-8 inline-flex rounded-md border border-[#D7B65F] px-7 py-3 text-xs font-semibold text-[#D7B65F] transition hover:bg-[#D7B65F] hover:text-black"
            >
              {isArabic ? "استكشف الأسواق" : "Explore Markets"}
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-[#D7B65F]/20 bg-black/95 px-5 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

            <Link href="/" className="flex items-center gap-2">
              <img
                src="/logo-icon.png"
                alt="BorsaView"
                className="h-7 w-7 object-contain"
              />
              <span className="font-bold tracking-wide text-[#D7B65F]">
                BorsaView
              </span>
            </Link>

            <p className="text-center text-[10px] text-gray-500">
              © {new Date().getFullYear()} BorsaView.{" "}
              {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
