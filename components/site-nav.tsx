"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
    {menuOpen && (
      <div aria-hidden="true" className="fixed inset-0 z-40 bg-[#432719]/15 backdrop-blur-[6px] min-[701px]:hidden" />
    )}
    <nav
      ref={navRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-[#633b25]/15 bg-[#faf6ee] shadow-[0_8px_24px_rgb(67_39_25_/_5%)]"
      aria-label="Navigasi utama"
    >
      <div className="mx-auto flex min-h-21 w-[min(1120px,calc(100%-48px))] items-center justify-between max-[700px]:min-h-18 max-[700px]:w-[calc(100%-36px)]">
        <Link
          className="inline-flex items-center gap-3 text-[27px] leading-none font-bold text-[#432719] focus-visible:rounded-sm focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#a76632] max-[700px]:gap-2.25 max-[700px]:text-[24px]"
          href="/"
          aria-label="KopiCina, beranda"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            className="size-13 object-contain max-[700px]:size-11"
            src="/assets/logo.png"
            alt=""
            width={60}
            height={60}
            priority
          />
          <span>KopiCina</span>
        </Link>

        <button
          className="hidden size-10.5 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-[#633b25]/20 text-[#432719] transition-colors hover:bg-[#633b25]/8 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#a76632] max-[700px]:flex"
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-controls="main-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span
            className={`h-0.5 w-5.5 rounded-sm bg-current transition-transform duration-180 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5.5 rounded-sm bg-current transition-opacity duration-180 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5.5 rounded-sm bg-current transition-transform duration-180 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>

        <ul
          id="main-menu"
          className={`m-0 list-none items-center gap-1 p-0 text-lg font-semibold text-[#594532] min-[701px]:flex max-[700px]:absolute max-[700px]:inset-x-0 max-[700px]:top-full max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:border-b max-[700px]:border-[#633b25]/15 max-[700px]:bg-[#faf6ee] max-[700px]:px-4.5 max-[700px]:py-3 max-[700px]:shadow-lg ${
            menuOpen ? "max-[700px]:flex" : "max-[700px]:hidden"
          }`}
        >
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                className={`block rounded-md px-3 py-2.5 transition-colors hover:bg-[#633b25]/8 hover:text-[#432719] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#a76632] max-[700px]:py-3 ${
                  pathname === item.href ? "bg-[#633b25]/10 text-[#432719]" : ""
                }`}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
    </>
  );
}
