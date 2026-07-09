import React from "react";
import { Minus, Square, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * DesktopWindow — simulates an Electron OS window frame.
 * Wraps the app content in a chrome with title bar, min/max/close buttons.
 */
export default function DesktopWindow({ title, subtitle, children, style, testId = "desktop-window", accent = "slate" }) {
  const navigate = useNavigate();

  return (
    <div
      data-testid={testId}
      className="mx-auto my-8 bg-white rounded-2xl shadow-[0_20px_60px_-12px_rgba(15,23,42,0.25)] overflow-hidden border border-slate-300/70 flex flex-col"
      style={style}
    >
      {/* Title bar */}
      <div className="h-11 bg-gradient-to-b from-slate-100 to-slate-50 border-b border-slate-200 flex items-center px-4 select-none flex-shrink-0">
        {/* macOS-style traffic lights */}
        <div className="flex items-center gap-2">
          <button
            data-testid="window-close-btn"
            onClick={() => navigate("/")}
            className="w-3 h-3 rounded-full bg-[#ff5f57] hover:bg-[#e2453d] transition-colors flex items-center justify-center group"
            aria-label="Close"
          >
            <X className="w-2 h-2 text-[#4d0000] opacity-0 group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            data-testid="window-min-btn"
            className="w-3 h-3 rounded-full bg-[#febc2e] hover:bg-[#f0a91d] transition-colors flex items-center justify-center group"
            aria-label="Minimize"
          >
            <Minus className="w-2 h-2 text-[#663d00] opacity-0 group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            data-testid="window-max-btn"
            className="w-3 h-3 rounded-full bg-[#28c840] hover:bg-[#1eb138] transition-colors flex items-center justify-center group"
            aria-label="Maximize"
          >
            <Square className="w-1.5 h-1.5 text-[#003300] opacity-0 group-hover:opacity-100" strokeWidth={4} />
          </button>
        </div>

        {/* Centered title */}
        <div className="flex-1 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xs font-semibold text-slate-700 tracking-tight">{title}</span>
          {subtitle && <span className="text-[10px] text-slate-400 uppercase tracking-[0.15em]">{subtitle}</span>}
        </div>

        {/* Right side placeholder for balance */}
        <div className="w-16" />
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}
