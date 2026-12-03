
"use client";

import { useMemo, useState } from "react";

type BookCategory =
  | "money"
  | "management"
  | "trading"
  | "psychology";

type Book = {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  cover: string;
  file: string;
};

// أضف الكتب هنا عند الحاجة
const books: Book[] = [];

const categories = [
  { id: "all", ar: "جميع الكتب", en: "All Books" },
  { id: "money", ar: "المال والاقتصاد", en: "Money & Economy" },
  { id: "management", ar: "إدارة المال", en: "Money Management" },
  { id: "trading", ar: "التداول", en: "Trading" },
  { id: "psychology", ar: "علم النفس", en: "Psychology" },
] as const;

const famousTraders = [
  { en: "Jesse Livermore", ar: "جيسي ليفرمور" },
  { en: "George Soros", ar: "جورج سوروس" },
  { en: "Warren Buffett", ar: "وارن بافيت" },
  { en: "Benjamin Graham", ar: "بنجامين غراهام" },
  { en: "Ray Dalio", ar: "راي داليو" },
  { en: "Paul Tudor Jones", ar: "بول تيودور جونز" },
];

export default function AcademyLibrary({
  locale,
}: {
  locale: string;
}) {
  const isArabic = locale === "ar";

  const [category, setCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const filteredBooks = useMemo(() => {
    return books.filter((book: Book) => {
      const matchesCategory =
        category === "all" || book.category === category;

      const query = search.toLowerCase();

      const matchesSearch =
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto max-w-7xl px-5 py-16 md:px-10"
    >
      {/* Header */}
      <header className="mb-12 text-center">
        <p className="mb-3 text-sm tracking-[0.3em] text-[#C9A45C]">
          BORSAVIEW ACADEMY
        </p>

        <h1 className="text-4xl font-semibold text-[#D8B66A] md:text-5xl">
          {isArabic ? "الأكاديمية" : "Academy"}
        </h1>

        <p className="mt-4 text-sm text-gray-400 md:text-base">
          {isArabic
            ? "مساحة للمعرفة المالية وفهم الأسواق"
            : "A space for financial knowledge and market understanding"}
        </p>
      </header>

      {/* Library */}
      <section className="mb-20">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-[#D8B66A]">
              {isArabic ? "مكتبة الكتب" : "Book Library"}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              {isArabic
                ? "مجموعة من الكتب والمراجع المالية"
                : "Books and financial references"}
            </p>
          </div>

          <span className="text-sm text-gray-400">
            {filteredBooks.length} {isArabic ? "كتاب" : "Books"}
          </span>
        </div>

        {/* Search */}
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            isArabic
              ? "ابحث عن كتاب أو مؤلف..."
              : "Search books or authors..."
          }
          className="mb-6 w-full rounded-lg border border-[#705A35] bg-black/30 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-[#D8B66A]"
        />

        {/* Categories */}
        <div className="mb-9 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item.id}
              onClick={() => setCategory(item.id)}
              className={`rounded-lg border px-4 py-2 text-sm transition ${
                category === item.id
                  ? "border-[#D8B66A] bg-[#D8B66A] text-black"
                  : "border-[#705A35] bg-black/20 text-gray-300 hover:border-[#D8B66A] hover:text-[#D8B66A]"
              }`}
            >
              {isArabic ? item.ar : item.en}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredBooks.map((book: Book) => (
              <button
                key={book.id}
                onClick={() => setSelectedBook(book)}
                className="group text-right"
              >
                <div className="overflow-hidden rounded-lg border border-[#705A35]/50 bg-black/40 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#D8B66A] group-hover:shadow-[0_8px_30px_rgba(201,164,92,0.12)]">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="aspect-[2/3] w-full object-cover"
                  />
                </div>

                <h3 className="mt-3 line-clamp-2 text-sm font-medium text-white group-hover:text-[#D8B66A]">
                  {book.title}
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  {book.author}
                </p>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#705A35] bg-black/20 px-5 py-16 text-center">
            <div className="mb-4 text-4xl text-[#D8B66A]">▤</div>

            <h3 className="text-lg text-[#D8B66A]">
              {isArabic
                ? "المكتبة بانتظار كتبها"
                : "Library awaiting books"}
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              {isArabic
                ? "ستظهر الكتب هنا بمجرد رفعها إلى المكتبة."
                : "Books will appear here once uploaded."}
            </p>
          </div>
        )}
      </section>

      {/* Trading Strategies */}
      <section className="mb-20">
        <h2 className="mb-3 text-2xl font-semibold text-[#D8B66A]">
          {isArabic
            ? "أهم استراتيجيات التداول"
            : "Key Trading Strategies"}
        </h2>

        <p className="mb-8 text-sm text-gray-400">
          {isArabic
            ? "تعرف على مدارس التحليل وأساليب قراءة الأسواق."
            : "Explore analytical approaches and market strategies."}
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-xl border border-[#705A35] bg-black/25 p-7 transition hover:border-[#D8B66A]">
            <h3 className="mb-3 text-xl text-[#D8B66A]">
              {isArabic
                ? "الاستراتيجيات الفنية"
                : "Technical Strategies"}
            </h3>

            <p className="text-sm leading-7 text-gray-300">
              {isArabic
                ? "استراتيجيات تعتمد على حركة السعر والرسوم البيانية والمؤشرات الفنية."
                : "Strategies based on price action, charts and technical indicators."}
            </p>
          </article>

          <article className="rounded-xl border border-[#705A35] bg-black/25 p-7 transition hover:border-[#D8B66A]">
            <h3 className="mb-3 text-xl text-[#D8B66A]">
              {isArabic
                ? "استراتيجيات التحليل الأساسي"
                : "Fundamental Strategies"}
            </h3>

            <p className="text-sm leading-7 text-gray-300">
              {isArabic
                ? "أساليب تعتمد على البيانات الاقتصادية والأخبار والسياسات النقدية وظروف السوق."
                : "Approaches based on economic data, news, monetary policy and market conditions."}
            </p>
          </article>
        </div>
      </section>

      {/* Famous Traders */}
      <section className="border-t border-[#705A35]/50 pt-12">
        <h2 className="mb-4 text-2xl font-semibold text-[#D8B66A]">
          {isArabic
            ? "أعلام الأسواق المالية"
            : "Figures of Financial Markets"}
        </h2>

        <p className="mb-6 text-sm text-gray-400">
          {isArabic
            ? "تعرف على أبرز الشخصيات التي تركت بصمتها في تاريخ الأسواق."
            : "Discover influential figures in financial market history."}
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {famousTraders.map((trader) => (
            <div
              key={trader.en}
              className="rounded-lg border border-[#705A35]/60 bg-black/20 p-5"
            >
              <h3 className="text-sm font-medium text-[#D8B66A]">
                {isArabic ? trader.ar : trader.en}
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                {isArabic ? trader.en : trader.ar}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PDF Reader */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#101010]">
          <div className="flex items-center justify-between border-b border-[#705A35] px-5 py-4">
            <div>
              <h3 className="font-semibold text-[#D8B66A]">
                {selectedBook.title}
              </h3>

              <p className="text-xs text-gray-400">
                {selectedBook.author}
              </p>
            </div>

            <button
              onClick={() => setSelectedBook(null)}
              className="rounded-lg border border-[#705A35] px-4 py-2 text-sm text-white hover:bg-[#705A35]"
            >
              {isArabic ? "إغلاق ×" : "Close ×"}
            </button>
          </div>

          <iframe
            src={selectedBook.file}
            title={selectedBook.title}
            className="min-h-0 flex-1 bg-white"
          />
        </div>
      )}
    </div>
  );
}
