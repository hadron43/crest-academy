"use client";

import { trackLead, waLink, defaultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type Props = {
  source: string;
  message?: string;
  children?: React.ReactNode;
  className?: string;
  variant?: "solid" | "outline" | "light";
};

const styles = {
  solid:
    "bg-wa text-white shadow-lg shadow-wa/30 hover:bg-wa-dark hover:shadow-wa-dark/30",
  outline:
    "border-2 border-wa-dark/20 bg-white text-wa-dark hover:border-wa-dark hover:bg-wa/5",
  light: "bg-white text-plum-800 hover:bg-plum-50",
};

/** Any link that opens WhatsApp. Tracks the click as a lead event. */
export function WaButton({ source, message = defaultMessage, children, className = "", variant = "solid" }: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLead(source)}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-all duration-200 active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children ?? "Chat on WhatsApp"}
    </a>
  );
}
