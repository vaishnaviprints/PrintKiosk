import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import PrintJobCard from "@/components/agent/PrintJobCard";
import { Activity, Inbox } from "lucide-react";

export default function LivePrintQueue({ jobs }) {
  return (
    <section
      className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col"
      data-testid="live-print-queue"
    >
      <header className="flex items-center justify-between p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base tracking-tight">Live print queue</h3>
            <p className="text-xs text-slate-500">Jobs are polled and printed in real time.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 dot-pulse" />
          <span className="text-xs font-semibold text-slate-700 tabular-nums" data-testid="queue-count">
            {jobs.length} active
          </span>
        </div>
      </header>

      <div className="p-4 min-h-[380px]">
        {jobs.length === 0 ? (
          <EmptyState />
        ) : (
          <motion.ul className="space-y-3" layout>
            <AnimatePresence initial={false}>
              {jobs.map((job) => (
                <motion.li
                  key={job.id}
                  layout
                  initial={{ opacity: 0, x: 30, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -30, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                >
                  <PrintJobCard job={job} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="h-[380px] flex flex-col items-center justify-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
        <Inbox className="w-6 h-6 text-slate-400" />
      </div>
      <p className="text-sm font-semibold text-slate-700">No jobs in the queue</p>
      <p className="text-xs text-slate-500 mt-1">
        New print jobs from the store kiosk will appear here.
      </p>
    </div>
  );
}
