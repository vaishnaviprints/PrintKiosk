import React from "react";
import { motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import PrintKioskLogo from "@/components/PrintKioskLogo";
import FluxLogo from "@/components/FluxLogo";

export default function AboutModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={onClose}
      data-testid="about-modal"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
      >
        <div className="relative p-8 pb-6 bg-gradient-to-br from-slate-900 to-teal-900 text-white overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="relative z-10">
            <PrintKioskLogo size="lg" variant="mono" />
            <div className="mt-6">
              <div className="text-[10px] uppercase tracking-[0.25em] font-semibold text-white/50">
                Version
              </div>
              <div className="text-2xl font-bold font-mono">0.3.0-preview</div>
              <div className="text-xs text-white/60 mt-1 font-mono">
                Build 20260114 · commit 8f6c1e4
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            data-testid="about-close-btn"
            className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <Row label="For">Vaishnavi Printers</Row>
          <Row label="Counter">counter-01 · Main store</Row>
          <Row label="Support">
            <a href="tel:+919000000000" className="text-teal-700 font-semibold inline-flex items-center gap-1 hover:underline">
              +91 90000 00000 <ExternalLink className="w-3 h-3" />
            </a>
          </Row>
          <Row label="Uptime">17 days · 4 hours</Row>

          <div className="pt-4 mt-2 border-t border-slate-100 space-y-3">
            <div className="text-[11px] text-slate-500 leading-relaxed">
              PrintKiosk is a product of <span className="font-semibold text-slate-800">Flux Technologies</span>.
              All rights reserved. Unauthorised distribution of the Software or Agent Key is prohibited.
            </div>
            <div className="flex items-center justify-between pt-2">
              <FluxLogo />
              <span className="text-[10px] text-slate-400 font-mono">© 2026</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-slate-400">
        {label}
      </span>
      <span className="text-slate-800 font-medium">{children}</span>
    </div>
  );
}
