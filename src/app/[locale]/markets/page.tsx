
import { setRequestLocale } from "next-intl/server";
import TradingViewChart from "@/components/TradingViewChart";
import TechnicalAnalysisWidget from "@/components/TechnicalAnalysisWidget";

type MarketsPageProps = {
  params: Promise<{ locale: string }>;
};

const currencies = [
  {
    number: "01",
    name: "EUR / USD",
    description: "اليورو مقابل الدولار",
    symbol: "FX:EURUSD",
    investingId: 1,
  },
  {
    number: "02",
    name: "GBP / USD",
    description: "الجنيه الإسترليني مقابل الدولار",
    symbol: "FX:GBPUSD",
    investingId: 2,
  },
  {
    number: "03",
    name: "USD / JPY",
    description: "الدولار مقابل الين الياباني",
    symbol: "FX:USDJPY",
    investingId: 3,
  },
  {
    number: "04",
    name: "USD / CHF",
    description: "الدولار مقابل الفرنك السويسري",
    symbol: "FX:USDCHF",
    investingId: 5,
  },
  {
    number: "05",
    name: "AUD / USD",
    description: "الدولار الأسترالي مقابل الدولار",
    symbol: "FX:AUDUSD",
    investingId: null,
  },
  {
    number: "06",
    name: "USD / CAD",
    description: "الدولار مقابل الدولار الكندي",
    symbol: "FX:USDCAD",
    investingId: null,
  },
];

export default async function MarketsPage({
  params,
}: MarketsPageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const isArabic = locale === "ar";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-hidden bg-black text-white"
      style={{
        backgroundImage: "url('/images/Add%20background-main.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-3 pb-16 pt-5 sm:px-5 lg:px-8">
        {/* مقدمة الصفحة */}
        <section className="mb-8 text-right">
          <p className="mb-7 text-xs leading-6 text-neutral-400">
            {isArabic
              ? "حركة الأسعار والمؤشرات الفنية لفهم تحركات السوق."
              : "Price movements and technical indicators to understand market trends."}
          </p>

          <div className="mb-2 text-[10px] tracking-[0.28em] text-[#c9ad68]">
            PRECIOUS METALS / 01
          </div>

          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            {isArabic ? "الذهب والمعادن الثمينة" : "Gold & Precious Metals"}
          </h1>

          <p className="mt-2 text-xs text-neutral-400">
            {isArabic
              ? "تابع حركة الذهب مقابل الدولار الأمريكي."
              : "Follow gold price movements against the US dollar."}
          </p>
        </section>

        {/* بطاقة الذهب */}
        <section className="mb-12 rounded-xl border border-[#b99b55]/25 bg-black/75 p-2 shadow-[0_0_25px_rgba(201,173,104,0.04)] sm:p-3">
          <div className="flex items-center justify-between gap-3 px-1 pb-3">
            <span className="rounded-full border border-[#b99b55]/30 px-3 py-1 text-[9px] tracking-wider text-[#d2b66e]">
              GOLD
            </span>

            <div className="text-right">
              <h2 className="text-sm font-semibold text-[#d5bb78]">
                XAU / USD
              </h2>
              <p className="mt-1 text-[10px] text-neutral-500">
                {isArabic ? "الذهب مقابل الدولار" : "Gold vs US Dollar"}
              </p>
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-md border border-white/10 bg-black">
            <TradingViewChart
              symbol="OANDA:XAUUSD"
              interval="D"
              locale={locale}
              height={320}
            />
          </div>

          <TechnicalAnalysisWidget
            pairId={null}
            pairName="XAU / USD"
            symbol="OANDA:XAUUSD"
            locale={locale}
          />
        </section>

        {/* قسم العملات */}
        <section>
          <div className="mb-6 text-right">
            <div className="mb-2 text-[10px] tracking-[0.28em] text-[#c9ad68]">
              FOREX MARKETS / 02
            </div>

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {isArabic ? "العملات الرئيسية" : "Major Currencies"}
            </h2>

            <p className="mt-2 text-xs leading-6 text-neutral-400">
              {isArabic
                ? "استكشف حركة أزواج العملات الأكثر متابعة في سوق الفوركس."
                : "Explore the most followed currency pairs in the Forex market."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {currencies.map((currency) => (
              <article
                key={currency.symbol}
                className="min-w-0 rounded-xl border border-[#b99b55]/20 bg-black/80 p-2 shadow-[0_0_22px_rgba(201,173,104,0.035)] transition-colors duration-300 hover:border-[#b99b55]/45 sm:p-3"
              >
                <div className="flex items-center justify-between gap-3 px-1 pb-3">
                  <span className="text-[10px] tracking-widest text-neutral-500">
                    {currency.number}
                  </span>

                  <div className="text-right">
                    <h3 className="text-sm font-semibold text-[#d5bb78]">
                      {currency.name}
                    </h3>
                    <p className="mt-1 text-[10px] text-neutral-500">
                      {isArabic
                        ? currency.description
                        : currency.name}
                    </p>
                  </div>
                </div>

                <div className="min-w-0 overflow-hidden rounded-md border border-white/10 bg-black">
                  <TradingViewChart
                    symbol={currency.symbol}
                    interval="D"
                    locale={locale}
                    height={250}
                  />
                </div>

                <TechnicalAnalysisWidget
                  pairId={currency.investingId}
                  pairName={currency.name}
                  symbol={currency.symbol}
                  locale={locale}
                />
              </article>
            ))}
          </div>
        </section>

        {/* تنويه */}
        <div className="mt-10 border-t border-[#b99b55]/15 pt-5 text-center">
          <p className="text-[10px] leading-6 text-neutral-500">
            {isArabic
              ? "البيانات والمؤشرات الفنية مقدمة من TradingView وInvesting.com بحسب الفترات المتاحة."
              : "Market data and technical indicators are provided by TradingView and Investing.com where available."}
          </p>
        </div>
      </div>
    </main>
  );
}
