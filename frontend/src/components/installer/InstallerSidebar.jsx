import React from "react";
import PrintKioskLogo from "@/components/PrintKioskLogo";
import FluxLogo from "@/components/FluxLogo";

/**
 * InstallerSidebar — brand + step tracker for the installer wizard.
 * Kept as a separate component to reduce complexity of the Installer page.
 */
export default function InstallerSidebar({ steps, currentIdx }) {
  return (
    <aside
      className="w-[280px] relative overflow-hidden flex flex-col p-8 text-white flex-shrink-0"
      style={{ background: "linear-gradient(160deg, #0b1220 0%, #0f2027 45%, #134e4a 100%)" }}
    >
      {/* Ambient decoration */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-teal-300/10 blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10">
        <PrintKioskLogo size="md" variant="mono" />
      </div>

      <div className="relative z-10 mt-10 flex-1">
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-4">
          Setup progress
        </div>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <StepTrackerItem
              key={s.id}
              label={s.label}
              index={i}
              state={getStepState(i, currentIdx)}
            />
          ))}
        </ol>
      </div>

      <div className="relative z-10 space-y-3">
        <p className="text-[10px] leading-relaxed text-white/40">
          By continuing, you agree to the terms &amp; conditions of PrintKiosk, a product of Flux Technologies.
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <FluxLogo variant="mono" />
        </div>
      </div>
    </aside>
  );
}

function getStepState(index, currentIdx) {
  if (index === currentIdx) return "active";
  if (index < currentIdx) return "done";
  return "pending";
}

const BULLET_STYLES = {
  active: "bg-teal-400 text-slate-900 border-teal-300 shadow-md shadow-teal-500/30",
  done: "bg-teal-500/20 text-teal-300 border-teal-500/40",
  pending: "bg-white/5 text-white/40 border-white/10",
};

const LABEL_STYLES = {
  active: "text-white",
  done: "text-white/60",
  pending: "text-white/40",
};

function StepTrackerItem({ label, index, state }) {
  return (
    <li className="flex items-center gap-3">
      <div
        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${BULLET_STYLES[state]}`}
      >
        {state === "done" ? "✓" : index + 1}
      </div>
      <span className={`text-xs font-medium ${LABEL_STYLES[state]}`}>{label}</span>
    </li>
  );
}
