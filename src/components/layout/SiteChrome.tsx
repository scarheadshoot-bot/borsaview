
"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function SiteChrome({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  // الصفحة الرئيسية تمتلك Header و Footer خاصين بها
  const isHomePage = pathname === "/";

  if (isHomePage) {
    return <>{children}</>;
  }

  // بقية صفحات الموقع تستخدم التصميم المشترك
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
