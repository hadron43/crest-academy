"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { telLink, trackLead, waLink, defaultMessage } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Mobile: a thumb-friendly bottom bar (Call + WhatsApp).
 * Desktop: a floating WhatsApp bubble.
 * Both appear after the visitor scrolls past the hero.
 */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Mobile bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-plum-100 bg-white/95 px-3 pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex gap-2.5">
          <a
            href={telLink(site.phones[0])}
            onClick={() => trackLead("sticky_call")}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-plum-200 py-3.5 font-semibold text-plum-800"
          >
            <PhoneIcon className="size-5" />
            Call
          </a>
          <a
            href={waLink(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead("sticky_whatsapp")}
            className="flex flex-[2] items-center justify-center gap-2 rounded-2xl bg-wa py-3.5 font-bold text-white shadow-lg shadow-wa/30"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp us
          </a>
        </div>
      </div>

      {/* Desktop bubble */}
      <a
        href={waLink(defaultMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackLead("floating_bubble")}
        aria-label="Chat with Crest Academy on WhatsApp"
        className={`group fixed bottom-6 right-6 z-40 hidden items-center gap-3 transition-all duration-300 md:flex ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-xl ring-1 ring-black/5 transition group-hover:-translate-x-1">
          Questions? Chat with us
        </span>
        <span className="relative grid size-16 place-items-center rounded-full bg-wa text-white shadow-xl shadow-wa/40">
          <span className="absolute inset-0 animate-ping-slow rounded-full bg-wa opacity-30" />
          <WhatsAppIcon className="relative size-8" />
        </span>
      </a>
    </>
  );
}
