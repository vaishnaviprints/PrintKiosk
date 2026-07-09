import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, Monitor, Printer, ArrowUpRight } from "lucide-react";
import PrintKioskLogo from "@/components/PrintKioskLogo";
import FluxLogo from "@/components/FluxLogo";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f6f7f9] relative overflow-hidden">
      {/* Ambient background shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-teal-100/40 blur-3xl" />
        <div className="absolute bottom-10 right-0 w-[500px] h-[500px] rounded-full bg-amber-50/60 blur-3xl" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between px-10 py-6 border-b border-slate-200/60 bg-white/60 backdrop-blur">
        <PrintKioskLogo size="md" />
        <div className="flex items-center gap-6">
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold">Preview build · v0.3.0</span>
          <FluxLogo />
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-10 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            Desktop Print Agent · Web Preview
          </div>
          <h1 className="text-6xl font-extrabold text-slate-900 leading-[1.05] tracking-tight">
            PrintKiosk
            <span className="block text-slate-400 text-3xl font-medium mt-3 tracking-normal">
              A counter-side agent for shop printers.<br/>
              Files upload · queue · print — with zero fuss.
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
          }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <PreviewCard
            to="/installer"
            icon={<Download className="w-6 h-6" />}
            eyebrow="Step 1"
            title="Launch the Installer"
            description="Custom-designed setup wizard. Terms & Conditions, component picker, install location, animated install progress — the whole flux."
            testId="launch-installer-card"
            cta="Open installer"
          />
          <PreviewCard
            to="/agent"
            icon={<Monitor className="w-6 h-6" />}
            eyebrow="Step 2"
            title="Open the Agent Window"
            description="Live print queue, animated sheet counter, printer status, agent connection. This is what runs on the counter PC after install."
            testId="launch-agent-card"
            cta="Open agent"
            highlight
          />
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <FeatureNote
            icon={<Printer className="w-4 h-4" />}
            title="Own installer UI"
            body="No default Windows installer. Every screen is branded PrintKiosk / Powered by Flux Technologies."
          />
          <FeatureNote
            icon={<span className="w-2 h-2 rounded-full bg-emerald-500 dot-pulse" />}
            title="Live print flow"
            body="See files arrive, decrypt, print — with an animated sheet counter incrementing in real time."
          />
          <FeatureNote
            icon={<ArrowUpRight className="w-4 h-4" />}
            title="Wire to real API later"
            body="Fully mocked demo now. Later, plug STORE_PRINT_API_URL + STORE_PRINT_AGENT_KEY to go live."
          />
        </div>
      </main>

      <footer className="relative z-10 border-t border-slate-200/60 py-6 px-10 flex items-center justify-between text-xs text-slate-500">
        <span>© 2026 Flux Technologies. All rights reserved.</span>
        <span className="font-mono">PrintKiosk · build 0.3.0-preview</span>
      </footer>
    </div>
  );
}

function PreviewCard({ to, icon, eyebrow, title, description, cta, testId, highlight }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
    >
      <Link
        to={to}
        data-testid={testId}
        className={`group block p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
          highlight
            ? "bg-slate-900 border-slate-900 text-white hover:shadow-2xl hover:shadow-slate-900/20"
            : "bg-white border-slate-200 hover:border-teal-300 hover:shadow-xl hover:shadow-slate-200/50"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              highlight ? "bg-white/10 text-white" : "bg-teal-50 text-teal-700"
            }`}
          >
            {icon}
          </div>
          <span
            className={`text-[10px] uppercase tracking-[0.2em] font-bold ${
              highlight ? "text-white/50" : "text-slate-400"
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight mb-3">{title}</h3>
        <p className={`text-sm leading-relaxed mb-8 ${highlight ? "text-white/70" : "text-slate-500"}`}>
          {description}
        </p>
        <div
          className={`inline-flex items-center gap-2 text-sm font-semibold ${
            highlight ? "text-teal-300" : "text-teal-700"
          } group-hover:gap-3 transition-all`}
        >
          {cta}
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </Link>
    </motion.div>
  );
}

function FeatureNote({ icon, title, body }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0">
        {icon}
      </div>
      <div>
        <div className="font-semibold text-slate-900 mb-1">{title}</div>
        <div className="text-slate-500 leading-relaxed">{body}</div>
      </div>
    </div>
  );
}
