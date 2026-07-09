import React from "react";
import { Check, Package, RefreshCw, MonitorDot, Cog, FileType, FileText, Lock, Link2 } from "lucide-react";

const COMPONENTS = [
  {
    id: "core", label: "PrintKiosk Core Engine", size: "42.8 MB", required: true,
    icon: <Package className="w-4 h-4" />,
    desc: "Main print agent runtime, job poller, and printer bridge.",
  },
  {
    id: "autoupdate", label: "Auto-Update Service", size: "3.2 MB", required: true,
    icon: <RefreshCw className="w-4 h-4" />,
    desc: "Checks Flux release manifest every 6 hours and applies updates.",
  },
  {
    id: "tray", label: "System Tray Icon", size: "1.1 MB", required: false,
    icon: <MonitorDot className="w-4 h-4" />,
    desc: "Shows connection status and lets you open the agent window quickly.",
  },
  {
    id: "winservice", label: "Windows Background Service", size: "2.4 MB", required: true,
    icon: <Cog className="w-4 h-4" />,
    desc: "Runs the agent on boot without needing to open the window.",
  },
  {
    id: "ghostscript", label: "Ghostscript (PDF Engine)", size: "28.6 MB", required: false,
    icon: <FileType className="w-4 h-4" />,
    desc: "Rasterises PDFs for accurate spooling to any Windows printer.",
  },
  {
    id: "sumatra", label: "SumatraPDF Silent Print", size: "6.8 MB", required: false,
    icon: <FileText className="w-4 h-4" />,
    desc: "Fast, headless PDF spooler used for the print pipeline.",
  },
  {
    id: "encryption", label: "AES-GCM Decryption Libs", size: "0.9 MB", required: true,
    icon: <Lock className="w-4 h-4" />,
    desc: "Decrypts customer files locally before sending to the printer.",
  },
  {
    id: "shortcuts", label: "Desktop & Start Menu shortcuts", size: "—", required: false,
    icon: <Link2 className="w-4 h-4" />,
    desc: "Create shortcuts for quick access after install.",
  },
];

export default function ComponentsStep({ components, setComponents }) {
  const totalSize = COMPONENTS
    .filter((c) => components[c.id])
    .reduce((sum, c) => sum + (parseFloat(c.size) || 0), 0)
    .toFixed(1);

  const toggle = (id, required) => {
    if (required) return;
    setComponents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-10 h-full flex flex-col">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Choose Components</h2>
        <p className="text-xs text-slate-500 mt-1">
          Select the components you&apos;d like to install. Required items are locked on.
        </p>
      </div>

      <div className="mt-6 flex-1 overflow-y-auto pr-1 space-y-1.5">
        {COMPONENTS.map((c) => {
          const on = components[c.id];
          return (
            <div
              key={c.id}
              data-testid={`component-${c.id}-row`}
              onClick={() => toggle(c.id, c.required)}
              className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all ${
                c.required ? "cursor-not-allowed" : "cursor-pointer hover:border-slate-300 hover:bg-slate-50"
              } ${on ? "border-teal-200 bg-teal-50/40" : "border-slate-200 bg-white"}`}
            >
              <div
                className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all ${
                  on
                    ? c.required
                      ? "bg-slate-400 border-slate-400"
                      : "bg-teal-600 border-teal-600"
                    : "bg-white border border-slate-300"
                }`}
              >
                {on && <Check className="w-3 h-3 text-white" strokeWidth={3.5} />}
              </div>

              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0">
                {c.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">{c.label}</span>
                  {c.required && (
                    <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                      Required
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 leading-snug">{c.desc}</div>
              </div>

              <div className="text-xs font-mono text-slate-400 flex-shrink-0">{c.size}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between px-4 py-3 rounded-lg bg-slate-900 text-white">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold">Space required</div>
          <div className="text-lg font-bold font-mono tabular-nums" data-testid="components-total-size">
            {totalSize} MB
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold">Space available</div>
          <div className="text-lg font-bold font-mono tabular-nums text-teal-300">128.4 GB</div>
        </div>
      </div>
    </div>
  );
}
