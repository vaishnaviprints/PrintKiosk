import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock } from "lucide-react";

export default function RecentJobs({ jobs }) {
  return (
    <section
      className="bg-white rounded-2xl border border-slate-200 shadow-sm"
      data-testid="recent-jobs-panel"
    >
      <header className="flex items-center justify-between p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base tracking-tight">Recently completed</h3>
            <p className="text-xs text-slate-500">Last 12 jobs sent to the printer.</p>
          </div>
        </div>
        <span className="text-xs text-slate-500 font-mono">
          {jobs.length} jobs
        </span>
      </header>

      <div className="p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10px] uppercase tracking-[0.15em] text-slate-400 font-semibold">
              <th className="text-left py-2 px-3">Order</th>
              <th className="text-left py-2 px-3">File</th>
              <th className="text-left py-2 px-3">Printer</th>
              <th className="text-right py-2 px-3">Sheets</th>
              <th className="text-right py-2 px-3">Completed</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j, idx) => (
              <motion.tr
                key={j.id + idx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02 }}
                className="border-t border-slate-100 hover:bg-slate-50/60"
                data-testid={`recent-row-${j.orderNumber}`}
              >
                <td className="py-3 px-3">
                  <span className="font-mono text-[11px] text-slate-500">{j.orderNumber}</span>
                </td>
                <td className="py-3 px-3">
                  <span className="font-medium text-slate-800 truncate block max-w-[280px]">{j.filename}</span>
                </td>
                <td className="py-3 px-3 text-slate-500 text-xs">{j.printer}</td>
                <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-800 font-semibold">
                  {j.totalSheets}
                </td>
                <td className="py-3 px-3 text-right">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {formatAgo(j.completedAt)}
                  </span>
                </td>
              </motion.tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-sm text-slate-400">
                  No completed jobs yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function formatAgo(date) {
  if (!date) return "—";
  const d = typeof date === "string" ? new Date(date) : date;
  const secs = Math.floor((Date.now() - d.getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ago`;
}
