import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Rocket } from "lucide-react";

export default function CompleteStep({ onFinish }) {
  return (
    <div className="p-10 h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
      {/* Confetti-like ambient rings */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-teal-100/50 blur-3xl" />
      </div>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 14 }}
        className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-xl shadow-teal-500/30 mb-6"
      >
        <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={2.4} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative z-10 text-3xl font-extrabold text-slate-900 tracking-tight"
      >
        Installation complete.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="relative z-10 text-sm text-slate-500 mt-3 max-w-md leading-relaxed"
      >
        PrintKiosk has been installed on your PC. The Windows Service is running in the background
        and will auto-start on boot.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="relative z-10 mt-8 flex items-center gap-6 text-xs"
      >
        <MetricPill label="Modules installed" value="7" />
        <div className="w-px h-8 bg-slate-200" />
        <MetricPill label="Total size" value="85.8 MB" />
        <div className="w-px h-8 bg-slate-200" />
        <MetricPill label="Time elapsed" value="0:47" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-10 flex items-center gap-2 text-[11px] text-slate-500"
      >
        <Rocket className="w-3.5 h-3.5" />
        Click <span className="font-semibold text-slate-800">Launch PrintKiosk</span> to open the agent window.
      </motion.div>
    </div>
  );
}

function MetricPill({ label, value }) {
  return (
    <div className="text-center">
      <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">{label}</div>
      <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-0.5">{value}</div>
    </div>
  );
}
