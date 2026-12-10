
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import TradingViewChart from "@/components/TradingViewChart";
import TechnicalAnalysisWidget from "@/components/TechnicalAnalysisWidget";

export default async function MarketsPage({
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

  const currencies = [
    {
      symbol: "FX:EURUSD",
      name: "EUR / USD",
      ar: "اليورو مقابل الدولار",
      investingId: "1",
    },
    {
      symbol: "FX:GBPUSD",
      name: "GBP / USD",
      ar: "الجنيه الإسترليني مقابل الدولار",
      investingId: "2",
    },
    {
      symbol: "FX:USDJPY",
      name: "USD / JPY",
      ar: "الدولار مقابل الين الياباني",
      investingId: "3",
    },
    {
      symbol: "FX:USDCHF",
      name: "USD / CHF",
      ar: "الدولار مقابل الفرنك السويسري",
      investingId: "5",
    },
    {
      symbol: "FX:AUDUSD",
      name: "AUD / USD",
      ar: "الدولار الأسترالي مقابل الدولار",
      investingId: null,
    },
    {
      symbol: "FX:USDCAD",
      name: "USD / CAD",
      ar: "الدولار مقابل الدولار الكندي",
      investingId: null,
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
        <section className="mx-auto max-w-6xl px-6 pb-10 pt-16">
          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#D7B65F]">
            BORSA VIEW / MARKETS
          </p>

          <h1 className="text-3xl font-bold leading-relaxed md:text-5xl">
            {isArabic ? "السوق الآن" : "Markets Now"}
          </h1>

          <div className="mt-6 h-[2px] w-20 bg-[#D7B65F]" />

          <p className="mt-7 max-w-3xl text-sm leading-9 text-gray-300 md:text-base">
            {isArabic
              ? "تابع حركة الأسواق المالية من خلال رسوم بيانية تفاعلية تعرض أسعار الذهب وأهم أزواج العملات العالمية. استكشف حركة الأسعار والمؤشرات الفنية لفهم تحركات السوق."
              : "Follow financial markets through interactive charts covering gold and major global currency pairs. Explore price movements and technical indicators."}
          </p>
        </section>

        {/* GOLD SECTION */}
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <div className="mb-6">
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#D7B65F]">
              01 / PRECIOUS METALS
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              {isArabic ? "الذهب والمعادن الثمينة" : "Gold & Precious Metals"}
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              {isArabic
                ? "تابع حركة الذهب مقابل الدولار الأمريكي."
                : "Follow gold against the US dollar."}
            </p>
          </div>

          <article className="overflow-hidden rounded-xl border border-[#D7B65F]/40 bg-[#050505] shadow-[0_0_30px_rgba(215,182,95,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7B65F]/20 bg-black/80 px-4 py-3">
              <div>
                <h3 className="font-bold text-[#D7B65F]">XAU / USD</h3>
                <p className="mt-1 text-xs text-gray-400">
                  {isArabic ? "الذهب مقابل الدولار" : "Gold / US Dollar"}
                </p>
              </div>

              <span className="rounded-full border border-[#D7B65F]/30 px-3 py-1 text-[10px] text-[#D7B65F]">
                GOLD
              </span>
            </div>

            <div className="p-2">
              <TradingViewChart
                symbol="OANDA:XAUUSD"
                interval="D"
                locale={isArabic ? "ar" : "en"}
                height={270}
              />
            </div>
          </article>
        </section>

        {/* CURRENCIES SECTION */}
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <div className="mb-7">
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#D7B65F]">
              02 / FOREX MARKETS
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              {isArabic ? "العملات الرئيسية" : "Major Currencies"}
            </h2>

            <p className="mt-3 text-sm leading-8 text-gray-400">
              {isArabic
                ? "استكشف حركة أزواج العملات الأكثر متابعة في سوق الفوركس."
                : "Explore major forex pairs through individual charts."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {currencies.map((currency, index) => (
              <article
                key={currency.symbol}
                className="overflow-hidden rounded-xl border border-[#D7B65F]/30 bg-[#050505] shadow-[0_8px_25px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#D7B65F]/20 bg-black/80 px-4 py-3">
                  <div>
                    <h3 className="font-bold text-[#D7B65F]">
                      {currency.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      {isArabic ? currency.ar : currency.name}
                    </p>
                  </div>

                  <span className="text-xs text-gray-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="p-2">
                  <TradingViewChart
                    symbol={currency.symbol}
                    interval="D"
                    locale={isArabic ? "ar" : "en"}
                    height={230}
                  />
                </div>

                {currency.investingId && (
                  <TechnicalAnalysisWidget
                    pairId={currency.investingId}
                    pairName={currency.name}
                    locale={locale}
                  />
                )}
              </article>
            ))}
          </div>
        </section>

        {/* INFORMATION NOTE */}
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <div className="border border-[#D7B65F]/20 bg-black/70 p-6 md:p-8">
            <p className="mb-3 text-xs font-bold tracking-widest text-[#D7B65F]">
              BORSA VIEW / MARKET DATA
            </p>

            <h2 className="text-lg font-bold">
              {isArabic ? "ملاحظة حول بيانات السوق" : "Market Data Notice"}
            </h2>

            <p className="mt-4 text-sm leading-8 text-gray-400">
              {isArabic
                ? "تعرض الرسوم البيانية من خلال TradingView، وتُعرض التقييمات الفنية المتاحة من Investing.com. قد تختلف سرعة تحديث البيانات بحسب السوق ومزود الخدمة. هذه القراءات أدوات معلوماتية وليست توصيات مضمونة."
                : "Charts are provided by TradingView, while available technical ratings are provided by Investing.com. Data update frequency may vary by market and provider. These readings are informational tools, not guaranteed recommendations."}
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
              {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
