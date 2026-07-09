import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Printer, ShieldCheck, Cloud } from "lucide-react";

export default function WelcomeStep() {
  const highlights = [
    { icon: <Printer className="w-4 h-4" />, label: "Direct-to-printer queue" },
    { icon: <ShieldCheck className="w-4 h-4" />, label: "AES-256 encrypted files" },
    { icon: <Cloud className="w-4 h-4" />, label: "Cloud-managed jobs" },
    { icon: <Sparkles className="w-4 h-4" />, label: "Auto-update built in" },
  ];

  return (
    <div className="p-10 h-full flex flex-col">
      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-[10px] font-semibold uppercase tracking-wider w-fit mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
        Setup Wizard · v0.3.0
      </div>

      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
        Welcome to the<br />
        <span className="text-teal-700">PrintKiosk installer.</span>
      </h1>
      <p className="text-slate-500 text-sm leading-relaxed max-w-md mb-8">
        This wizard will install <span className="font-semibold text-slate-700">PrintKiosk Counter Agent</span> on
        your Windows PC. It runs quietly in the system tray and prints customer files sent from the store kiosk.
      </p>

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
        className="grid grid-cols-2 gap-3 mb-8"
      >
        {highlights.map((h) => (
          <motion.div
            key={h.label}
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100"
          >
            <div className="w-8 h-8 rounded-md bg-white border border-slate-200 flex items-center justify-center text-teal-700">
              {h.icon}
            </div>
            <span className="text-xs font-semibold text-slate-700">{h.label}</span>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-auto p-4 rounded-lg bg-amber-50 border border-amber-100">
        <p className="text-xs text-amber-800 leading-relaxed">
          <span className="font-bold">Recommended:</span> Close other printer utilities before you proceed.
          Click <span className="font-semibold">Next</span> to continue.
        </p>
      </div>
    </div>
  );
}
