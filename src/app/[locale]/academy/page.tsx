
import { setRequestLocale } from "next-intl/server";
import AcademyLibrary from "@/components/academy/AcademyLibrary";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AcademyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen bg-transparent text-white">
      <AcademyLibrary locale={locale} />
    </main>
  );
}
