"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "../utils/LanguageContext";

export default function Navber() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Word-to-word links as shown in the reference image
  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: t.nav.aboutUs, href: "/about" },
    { name: t.nav.parts, href: "/products" },
    { name: t.nav.searchByOem, href: "/products" },
    { name: t.nav.blog, href: "/news" },
    { name: t.nav.contactUs, href: "/contact-us" },
  ];

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-[100] w-full transition-all duration-300 bg-[#060B11]/95 backdrop-blur-md border-b border-[#1E293B]/70 ${
        isScrolled ? "py-2 shadow-xl shadow-black/50" : "py-2.5"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Bigger Brand Logo */}
        <Link href="/" className="flex items-center shrink-0 group select-none">
          <img
            src="/lampa-i-zderzak-logo.png"
            alt="LampaIZderzak.pl"
            className={`w-auto object-contain rounded-xl transition-all duration-300 group-hover:scale-105 ${
              isScrolled
                ? "h-12 sm:h-14 lg:h-16"
                : "h-16 sm:h-20 lg:h-24 xl:h-28"
            }`}
          />
        </Link>

        {/* Right: Bold Nav Links with Larger Gap + Language Switcher */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 shrink-0">
          <nav className="flex items-center gap-6 md:gap-8 lg:gap-12 xl:gap-14 text-[14px] lg:text-[15px] font-bold">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.split("?")[0]);

              return (
                <Link
                  key={link.href + link.name}
                  href={link.href}
                  className={`whitespace-nowrap font-bold transition-colors hover:text-white ${
                    isActive ? "text-white" : "text-[#D1DCE8]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher Dropdown */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen((prev) => !prev)}
              aria-label={t.nav.language}
              aria-expanded={langDropdownOpen}
              className="flex items-center gap-1.5 bg-[#0D1520] hover:bg-[#142034] border border-[#23354E] rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-[#D1DCE8] hover:text-white transition-colors cursor-pointer"
            >
              <Globe size={15} className="text-[#94A3B8]" />
              <span>{language.toUpperCase()}</span>
              <ChevronDown
                size={13}
                className={`text-[#94A3B8] transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-[#0D1520] border border-[#23354E] rounded-lg shadow-xl py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("en");
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                    language === "en"
                      ? "bg-[#1E293B] text-white font-semibold"
                      : "text-[#D1DCE8] hover:bg-[#142034] hover:text-white"
                  }`}
                >
                  <span>English</span>
                  <span className="text-[11px] text-[#94A3B8]">EN</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("pl");
                    setLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                    language === "pl"
                      ? "bg-[#1E293B] text-white font-semibold"
                      : "text-[#D1DCE8] hover:bg-[#142034] hover:text-white"
                  }`}
                >
                  <span>Polski</span>
                  <span className="text-[11px] text-[#94A3B8]">PL</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white bg-[#0D1520] border border-[#23354E] rounded-lg transition-colors cursor-pointer"
          aria-label={t.nav.toggleNavigation}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#060B11] border-t border-[#23354E] px-4 pt-4 pb-6 mt-2 space-y-4 shadow-2xl">
          <nav className="flex flex-col space-y-2 text-sm font-bold text-slate-200">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`py-2 px-3 rounded-lg font-bold hover:bg-[#0D1520] hover:text-white transition-colors ${
                  pathname === link.href ? "bg-[#0D1520] text-white" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#1E293B] flex items-center justify-between px-3">
            <span className="text-xs font-medium text-slate-400">{t.nav.language}</span>
            <div
              className="flex items-center bg-[#0D1520] border border-[#23354E] rounded-lg p-0.5 text-xs font-semibold"
              role="group"
              aria-label={t.nav.language}
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  language === "en"
                    ? "bg-[#1E293B] text-white"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("pl")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  language === "pl"
                    ? "bg-[#1E293B] text-white"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                PL
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
