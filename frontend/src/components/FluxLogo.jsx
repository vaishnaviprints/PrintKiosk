import React from "react";

/**
 * Flux Technologies Logo — geometric prism mark + wordmark.
 * variants: default (color on light), mono (light on dark), tiny (footer)
 */
export default function FluxLogo({ variant = "default", className = "" }) {
  const isMono = variant === "mono";
  const isTiny = variant === "tiny";

  return (
    <div className={`flex items-center gap-2.5 ${className}`} data-testid="flux-logo">
      <div className="flex items-center gap-1">
        <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-slate-400">
          Powered by
        </span>
      </div>
      <div className="flex items-center gap-2">
        {/* Flux mark — stacked parallelograms */}
        <svg
          width={isTiny ? "16" : "20"}
          height={isTiny ? "16" : "20"}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 6 L14 6 L10 12 L20 12 L16 18 L6 18 Z"
            fill={isMono ? "#ffffff" : "#0b1220"}
          />
          <path
            d="M14 6 L20 6 L16 12 L10 12 Z"
            fill={isMono ? "#5eead4" : "#14b8a6"}
          />
        </svg>
        <span
          className={`font-bold tracking-tight ${isTiny ? "text-xs" : "text-sm"} ${
            isMono ? "text-white" : "text-slate-900"
          }`}
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Flux<span className={isMono ? "text-teal-300" : "text-teal-600"}>.</span>Technologies
        </span>
      </div>
    </div>
  );
}
