"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { WaButton } from "./WaButton";
import { PhoneIcon } from "./icons";
import { site } from "@/lib/site";
import { telLink, trackLead } from "@/lib/whatsapp";

const nav = [
  { href: "#programs", label: "Programs" },
  { href: "#faculty", label: "Faculty" },
  { href: "#results", label: "Results" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Visit us" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white/90 shadow-sm backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <a href="#top" aria-label="Crest Academy home" onClick={() => setOpen(false)}>
          <Logo light={!scrolled && !open} />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition ${
                scrolled ? "text-ink/70 hover:text-plum-700" : "text-white/80 hover:text-white"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telLink(site.phones[0])}
            onClick={() => trackLead("header_call")}
            className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition md:flex ${
              scrolled ? "text-plum-800 hover:bg-plum-50" : "text-white hover:bg-white/10"
            }`}
          >
            <PhoneIcon className="size-4" />
            {site.phones[0]}
          </a>
          <WaButton source="header" className="hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            WhatsApp us
          </WaButton>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={`grid size-11 place-items-center rounded-full lg:hidden ${
              scrolled || open ? "text-ink" : "text-white"
            }`}
          >
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-plum-100 bg-white px-4 pb-6 pt-2 lg:hidden">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-plum-50 py-4 text-lg font-medium text-ink"
            >
              {n.label}
            </a>
          ))}
          <WaButton source="mobile_menu" className="mt-5 w-full">
            WhatsApp us
          </WaButton>
        </nav>
      )}
    </header>
  );
}
