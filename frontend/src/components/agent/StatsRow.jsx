import React, { useEffect, useState } from "react";
import { Files, Layers, Printer, LayoutList, TrendingUp } from "lucide-react";

export default function StatsRow({ jobsToday, papersToday, queueDepth, activePrinters }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-testid="stats-row">
      <StatCard
        label="Jobs today"
        value={jobsToday}
        icon={<Files className="w-4 h-4" />}
        accent="teal"
        trend="+12%"
      />
      <StatCard
        label="Sheets printed today"
        value={papersToday}
        icon={<Layers className="w-4 h-4" />}
        accent="slate"
        trend="+34"
        big
        testId="stats-papers-today"
      />
      <StatCard
        label="Queue depth"
        value={queueDepth}
        icon={<LayoutList className="w-4 h-4" />}
        accent="amber"
      />
      <StatCard
        label="Active printers"
        value={`${activePrinters}/3`}
        icon={<Printer className="w-4 h-4" />}
        accent="emerald"
      />
    </div>
  );
}

function StatCard({ label, value, icon, accent, trend, big, testId }) {
  const accents = {
    teal: "bg-teal-50 text-teal-700 border-teal-100",
    slate: "bg-slate-900 text-white border-slate-900",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  };

  const isDark = accent === "slate";

  return (
    <div
      className={`p-5 rounded-xl border transition-all ${accents[accent]} ${
        isDark ? "shadow-lg shadow-slate-900/10" : "hover:border-slate-300"
      }`}
      data-testid={testId}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            isDark ? "bg-white/10" : "bg-white"
          }`}
        >
          {icon}
        </div>
        {trend && (
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${
              isDark ? "text-teal-300" : "opacity-70"
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
      <div className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${isDark ? "text-white/50" : "opacity-70"}`}>
        {label}
      </div>
      <AnimatedCounter
        value={value}
        className={`font-bold font-mono tabular-nums mt-1 ${
          big ? "text-4xl" : "text-3xl"
        } ${isDark ? "text-white" : "text-slate-900"}`}
      />
    </div>
  );
}

function AnimatedCounter({ value, className }) {
  const numeric = typeof value === "number" ? value : parseInt(String(value), 10);
  const [display, setDisplay] = useState(Number.isFinite(numeric) ? numeric : 0);

  useEffect(() => {
    if (typeof value !== "number") return undefined;
    let cancelled = false;
    let stepTimer;

    // Use functional setState so we don't need `display` in deps.
    setDisplay((from) => {
      const diff = value - from;
      if (diff === 0) return from;
      const steps = Math.min(24, Math.max(6, Math.abs(diff)));
      let i = 0;
      stepTimer = setInterval(() => {
        i += 1;
        if (cancelled) return;
        setDisplay(() => {
          if (i >= steps) {
            clearInterval(stepTimer);
            return value;
          }
          return Math.round(from + (diff * i) / steps);
        });
      }, 24);
      return from;
    });

    return () => {
      cancelled = true;
      if (stepTimer) clearInterval(stepTimer);
    };
  }, [value]);

  return <div className={className}>{typeof value === "number" ? display.toLocaleString() : value}</div>;
}
