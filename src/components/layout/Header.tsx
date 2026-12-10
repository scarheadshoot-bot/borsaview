
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("Nav");

  const items = siteConfig.nav.filter(
    (item) => item.key !== "home"
  );

  return (
    <header
      className="relative z-50 w-full border-b border-[#b89545]/30 bg-black"
    >
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={() => setOpen(false)}
          aria-label="BorsaView Home"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-5">
          {items.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.key}
                href={item.href}
                className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#d6b45c]"
                    : "text-gray-300 hover:text-[#d6b45c]"
                }`}
              >
                {t(item.key)}

                {active && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#d6b45c]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-3">
          <LanguageSwitcher />

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#b89545]/40 text-[#d6b45c] transition hover:bg-[#b89545]/10 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? (
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="border-t border-[#b89545]/20 bg-black px-4 py-4 xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {items.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-white/5 px-3 py-3 text-sm transition-colors ${
                    active
                      ? "bg-[#d6b45c]/10 text-[#d6b45c]"
                      : "text-gray-300 hover:bg-[#d6b45c]/5 hover:text-[#d6b45c]"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
