import React from "react";
import { Printer } from "lucide-react";

/**
 * PrintKiosk Logo — typographic mark with printer glyph.
 * variants: full (default), mono (white/dark bg), compact (icon only)
 */
export default function PrintKioskLogo({ size = "md", variant = "full", className = "" }) {
  const sizes = {
    sm: { icon: "w-6 h-6", text: "text-base", box: "w-8 h-8" },
    md: { icon: "w-5 h-5", text: "text-lg", box: "w-9 h-9" },
    lg: { icon: "w-6 h-6", text: "text-2xl", box: "w-11 h-11" },
  };
  const s = sizes[size] || sizes.md;

  const isMono = variant === "mono";

  return (
    <div className={`flex items-center gap-3 ${className}`} data-testid="printkiosk-logo">
      <div
        className={`${s.box} rounded-xl flex items-center justify-center relative overflow-hidden ${
          isMono
            ? "bg-white/10 text-white ring-1 ring-white/20"
            : "bg-teal-600 text-white shadow-md shadow-teal-500/25"
        }`}
      >
        <Printer className={s.icon} strokeWidth={2.2} />
        <div className={`absolute -bottom-1 left-1.5 right-1.5 h-1 rounded-sm ${isMono ? "bg-white/40" : "bg-white/60"}`} />
      </div>
      {variant !== "compact" && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-tight ${s.text} ${
              isMono ? "text-white" : "text-slate-900"
            }`}
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Print<span className={isMono ? "text-teal-300" : "text-teal-600"}>Kiosk</span>
          </span>
          <span
            className={`text-[9px] uppercase tracking-[0.25em] font-semibold ${
              isMono ? "text-white/50" : "text-slate-400"
            }`}
          >
            Counter Agent
          </span>
        </div>
      )}
    </div>
  );
}
