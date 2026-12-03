
import { setRequestLocale } from "next-intl/server";
import Link from "@/i18n/navigation";
import TradingViewChart from "@/components/TradingViewChart";

type Props = {
  params: Promise<{ locale: string }>;
};

const marketSections = [
  {
    number: "02",
    title: "اليورو مقابل الدولار",
    symbol: "EUR / USD",
    description:
      "يمثل هذا الزوج العلاقة بين اليورو والدولار الأمريكي، وهما من أهم العملات في الاقتصاد العالمي. وتتأثر قيمته بالسياسات النقدية والبيانات الاقتصادية في منطقة اليورو والولايات المتحدة.",
    chartSymbol: "FX:EURUSD",
  },
  {
    number: "03",
    title: "الجنيه الإسترليني مقابل الدولار",
    symbol: "GBP / USD",
    description:
      "يعكس هذا الزوج قيمة الجنيه الإسترليني مقارنة بالدولار الأمريكي، ويتأثر بالتطورات الاقتصادية وقرارات البنوك المركزية في بريطانيا والولايات المتحدة.",
    chartSymbol: "FX:GBPUSD",
  },
  {
    number: "04",
    title: "الدولار مقابل الين الياباني",
    symbol: "USD / JPY",
    description:
      "يعرض هذا الزوج العلاقة بين الدولار الأمريكي والين الياباني، ويُعد من أزواج العملات المهمة في الأسواق العالمية.",
    chartSymbol: "FX:USDJPY",
  },
  {
    number: "05",
    title: "الدولار مقابل الفرنك السويسري",
    symbol: "USD / CHF",
    description:
      "يوضح هذا الزوج قيمة الدولار الأمريكي مقابل الفرنك السويسري، الذي يتمتع بمكانة مهمة في النظام المالي العالمي.",
    chartSymbol: "FX:USDCHF",
  },
  {
    number: "06",
    title: "الدولار الأسترالي مقابل الأمريكي",
    symbol: "AUD / USD",
    description:
      "يعكس هذا الزوج العلاقة بين الدولار الأسترالي والأمريكي، ويتأثر بالأوضاع الاقتصادية والتجارية والسياسات النقدية.",
    chartSymbol: "FX:AUDUSD",
  },
  {
    number: "07",
    title: "الدولار الأمريكي مقابل الكندي",
    symbol: "USD / CAD",
    description:
      "يعرض هذا الزوج قيمة الدولار الأمريكي مقابل الدولار الكندي، وتتأثر حركته بالبيانات الاقتصادية والتجارة بين البلدين.",
    chartSymbol: "FX:USDCAD",
  },
];

export default async function MarketsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isArabic = locale === "ar";

  const navigation = isArabic
    ? [
        { label: "الرئيسية", href: "/" },
        { label: "السوق الآن", href: "/markets" },
        { label: "الذهب", href: "/gold" },
        { label: "العملات", href: "/currencies" },
        { label: "الأخبار والتحليلات", href: "/news" },
        { label: "الأكاديمية", href: "/academy" },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Markets", href: "/markets" },
        { label: "Gold", href: "/gold" },
        { label: "Currencies", href: "/currencies" },
        { label: "News & Analysis", href: "/news" },
        { label: "Academy", href: "/academy" },
      ];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#050505] text-white"
    >
      {/* Background */}
      <div className="fixed inset-0 -z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('/images/Add%20background-main.png')",
          }}
        />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-[#b99a50]/20 bg-black/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-5 md:flex-row">
          <Link href="/" className="shrink-0">
            <img
              src="/logo-full.png"
              alt="BorsaView"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors hover:text-[#d4b46a] ${
                  item.href === "/markets"
                    ? "font-semibold text-[#d4b46a]"
                    : "text-gray-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="rounded-full border border-[#b99a50]/50 px-4 py-2 text-xs text-[#d4b46a] transition hover:bg-[#b99a50]/10"
          >
            {isArabic ? "الرئيسية" : "Home"}
          </Link>
        </div>
      </header>

      {/* Page Intro */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-16 text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-[#c5a45b]">
          BORSAVIEW — MARKET WATCH
        </p>

        <h1 className="mb-5 text-3xl font-bold tracking-wide md:text-5xl">
          {isArabic ? "السوق الآن" : "Markets Now"}
        </h1>

        <div className="mx-auto mb-6 h-px w-20 bg-[#c5a45b]" />

        <p className="mx-auto max-w-2xl text-sm leading-8 text-gray-400 md:text-base">
          {isArabic
            ? "تابع الرسوم البيانية لأبرز الأصول والعملات العالمية، وتعرّف على طبيعة كل سوق والعوامل الاقتصادية المرتبطة به."
            : "Explore charts of major global assets and currencies, and learn about each market and its economic context."}
        </p>
      </section>

      {/* Gold Section */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="mb-2 text-xs tracking-widest text-[#c5a45b]">
              01 — GOLD MARKET
            </p>
            <h2 className="text-2xl font-bold">
              {isArabic ? "الذهب مقابل الدولار" : "Gold vs US Dollar"}
            </h2>
          </div>

          <span className="rounded border border-[#b99a50]/40 px-4 py-2 text-sm text-[#d4b46a]">
            XAU / USD
          </span>
        </div>

        <p className="mb-6 max-w-4xl text-sm leading-8 text-gray-400">
          {isArabic
            ? "يُعد الذهب من أبرز الأصول التي تحظى باهتمام الأسواق العالمية. وتتأثر قيمته بعوامل متعددة، من بينها أسعار الفائدة وقوة الدولار والظروف الاقتصادية والسياسية."
            : "Gold is one of the most closely followed assets in global markets. Its value is influenced by interest rates, the US dollar, and broader economic conditions."}
        </p>

        <div className="overflow-hidden rounded-xl border border-[#b99a50]/30 bg-[#0b0b0b] p-2 shadow-2xl shadow-black/40">
          <TradingViewChart
            symbol="OANDA:XAUUSD"
            interval="D"
            locale={isArabic ? "ar" : "en"}
            height={420}
          />
        </div>

        <p className="mt-3 text-xs text-gray-500">
          {isArabic
            ? "الرسم البياني لسعر أونصة الذهب مقابل الدولار الأمريكي."
            : "Gold price chart against the US dollar."}
        </p>
      </section>

      {/* Divider */}
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <div className="h-px bg-gradient-to-r from-transparent via-[#b99a50]/50 to-transparent" />
      </div>

      {/* Forex Intro */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-12">
        <p className="mb-3 text-xs tracking-widest text-[#c5a45b]">
          GLOBAL CURRENCY MARKET
        </p>

        <h2 className="mb-4 text-2xl font-bold md:text-3xl">
          {isArabic ? "أزواج العملات الرئيسية" : "Major Currency Pairs"}
        </h2>

        <p className="max-w-3xl text-sm leading-8 text-gray-400">
          {isArabic
            ? "تُظهر أزواج العملات القيمة النسبية لعملة مقابل أخرى. وتتحرك أسعارها وفق عوامل اقتصادية ونقدية متعددة، مثل معدلات الفائدة والتضخم والتجارة الدولية."
            : "Currency pairs show the relative value of one currency against another. Their prices respond to economic and monetary factors such as interest rates, inflation, and international trade."}
        </p>
      </section>

      {/* Currency Charts */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-16">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {marketSections.map((market) => (
            <article
              key={market.chartSymbol}
              className="overflow-hidden rounded-xl border border-[#b99a50]/25 bg-[#0b0b0b]/95 p-4 transition duration-300 hover:border-[#c5a45b]/60"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="mb-2 text-xs tracking-widest text-[#c5a45b]">
                    {market.number} — FOREX
                  </p>

                  <h3 className="text-lg font-semibold text-white">
                    {isArabic
                      ? market.title
                      : market.symbol}
                  </h3>
                </div>

                <span className="shrink-0 rounded border border-[#b99a50]/40 px-3 py-2 text-xs text-[#d4b46a]">
                  {market.symbol}
                </span>
              </div>

              <p className="mb-5 min-h-[76px] text-sm leading-7 text-gray-400">
                {market.description}
              </p>

              <div className="overflow-hidden rounded-lg border border-white/10 bg-black">
                <TradingViewChart
                  symbol={market.chartSymbol}
                  interval="D"
                  locale={isArabic ? "ar" : "en"}
                  height={320}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                <span>
                  {isArabic ? "الرسم البياني" : "Price Chart"}
                </span>
                <span>BorsaView</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-lg border border-[#b99a50]/20 bg-[#111]/80 px-5 py-5">
          <h3 className="mb-3 text-sm font-semibold text-[#d4b46a]">
            {isArabic ? "ملاحظة حول بيانات السوق" : "Market Data Notice"}
          </h3>

          <p className="text-xs leading-7 text-gray-400">
            {isArabic
              ? "تُعرض الرسوم البيانية لأغراض المعلومات والتثقيف فقط. قد تختلف سرعة تحديث البيانات أو تتأخر بحسب مزود البيانات والسوق. لا تمثل هذه الرسوم توصية استثمارية أو دعوة لاتخاذ قرارات شراء أو بيع."
              : "Charts are provided for informational and educational purposes only. Data updates and delays may vary by provider and market. Nothing on this page is an investment recommendation or an instruction to buy or sell."}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#b99a50]/20 bg-black/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center md:flex-row">
          <img
            src="/logo-icon.png"
            alt="BorsaView"
            className="h-9 w-9 object-contain"
          />

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} BorsaView.{" "}
            {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>

          <Link
            href="/"
            className="text-xs text-[#c5a45b] transition hover:text-white"
          >
            {isArabic ? "العودة إلى الرئيسية" : "Back to Home"}
          </Link>
        </div>
      </footer>
    </main>
  );
}

