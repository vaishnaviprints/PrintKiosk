import React from "react";
import { motion } from "framer-motion";
import { Printer, Zap, PowerOff, Palette, Layers } from "lucide-react";

export default function PrinterStatus({ printers }) {
  return (
    <section
      className="bg-white rounded-2xl border border-slate-200 shadow-sm"
      data-testid="printer-status-panel"
    >
      <header className="flex items-center justify-between p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <Printer className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base tracking-tight">Printers</h3>
            <p className="text-xs text-slate-500">Connected devices &amp; live status.</p>
          </div>
        </div>
      </header>

      <ul className="p-4 space-y-3">
        {printers.map((p) => (
          <PrinterRow key={p.id} printer={p} />
        ))}
      </ul>
    </section>
  );
}

function getIconWrapperClass({ isPrinting, isOnline }) {
  const base = "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 relative";
  if (isPrinting) return `${base} bg-teal-100 text-teal-700`;
  if (isOnline) return `${base} bg-white border border-slate-200 text-slate-600`;
  return `${base} bg-slate-100 text-slate-400`;
}

function PrinterRow({ printer }) {
  const isOnline = printer.status === "online";
  const isPrinting = Boolean(printer.activeJob);
  const iconWrapperClass = getIconWrapperClass({ isPrinting, isOnline });

  return (
    <li
      className={`p-4 rounded-xl border transition-colors ${
        isOnline
          ? "border-slate-200 bg-slate-50/60"
          : "border-slate-200 bg-white opacity-70"
      }`}
      data-testid={`printer-row-${printer.id}`}
    >
      <div className="flex items-center gap-3">
        <div className={iconWrapperClass}>
          {isOnline ? <Printer className="w-4 h-4" /> : <PowerOff className="w-4 h-4" />}
          {isPrinting && (
            <motion.div
              initial={{ y: -6, opacity: 0 }}
              animate={{ y: 8, opacity: 1 }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: "loop" }}
              className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-2 bg-white border-t-2 border-teal-500 rounded-sm"
            />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-900 truncate">{printer.name}</span>
            <StatusPill status={printer.status} />
          </div>
          <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              {printer.kind.toLowerCase().includes("colour") ? (
                <Palette className="w-3 h-3" />
              ) : (
                <Layers className="w-3 h-3" />
              )}
              {printer.kind}
            </span>
            <span className="text-slate-300">·</span>
            <span className="font-mono tabular-nums">
              {printer.papersToday} sheets today
            </span>
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <div className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-semibold">
            Queue
          </div>
          <div className="text-sm font-bold text-slate-900 font-mono tabular-nums">{printer.queueLength}</div>
        </div>
      </div>

      {isPrinting && printer.activeJob && (
        <div className="mt-3 pl-13 pt-3 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs">
            <Zap className="w-3 h-3 text-teal-600" />
            <span className="text-slate-500">Printing</span>
            <span className="font-semibold text-slate-800 truncate max-w-[220px]">
              {printer.activeJob.filename}
            </span>
            <span className="ml-auto font-mono tabular-nums text-teal-700 font-bold">
              {printer.activeJob.sheetsPrinted}/{printer.activeJob.totalSheets}
            </span>
          </div>
        </div>
      )}
    </li>
  );
}

function StatusPill({ status }) {
  const map = {
    online: { label: "Online", dot: "bg-emerald-500", ring: "border-emerald-200 bg-emerald-50 text-emerald-700" },
    offline: { label: "Offline", dot: "bg-slate-400", ring: "border-slate-200 bg-slate-100 text-slate-600" },
    jam: { label: "Paper jam", dot: "bg-red-500", ring: "border-red-200 bg-red-50 text-red-700" },
  };
  const m = map[status] || map.offline;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${m.ring}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${m.dot} ${status === "online" ? "dot-pulse" : ""}`} />
      {m.label}
    </span>
  );
}
