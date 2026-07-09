import React, { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

const STEPS_LOG = [
  { tone: "info", text: "▶  Preparing installation…" },
  { tone: "info", text: "▶  Creating install directory: C:\\Program Files\\Flux Technologies\\PrintKiosk" },
  { tone: "info", text: "▶  Extracting PrintKiosk Core Engine…" },
  { tone: "done", text: "✓  Core Engine extracted (42.8 MB)" },
  { tone: "info", text: "▶  Extracting Auto-Update Service…" },
  { tone: "done", text: "✓  Auto-Update Service ready" },
  { tone: "info", text: "▶  Registering Windows Background Service (PrintKioskAgent)…" },
  { tone: "done", text: "✓  Service registered · start type: auto" },
  { tone: "info", text: "▶  Installing Ghostscript PDF engine…" },
  { tone: "info", text: "▶  Installing SumatraPDF silent print module…" },
  { tone: "done", text: "✓  PDF pipeline configured" },
  { tone: "info", text: "▶  Installing AES-GCM decryption libraries…" },
  { tone: "done", text: "✓  Cryptography module hardened" },
  { tone: "info", text: "▶  Provisioning system tray hook…" },
  { tone: "done", text: "✓  Tray hook installed" },
  { tone: "info", text: "▶  Writing config: config\\agent.yaml" },
  { tone: "info", text: "▶  Registering firewall rules for polling API…" },
  { tone: "done", text: "✓  Firewall rules added (outbound 443)" },
  { tone: "info", text: "▶  Creating Start Menu shortcuts…" },
  { tone: "warn", text: "•  Skipping desktop shortcut (deselected)" },
  { tone: "info", text: "▶  Verifying installation integrity…" },
  { tone: "done", text: "✓  SHA-256 verified for all installed modules" },
  { tone: "done", text: "✓  Installation completed successfully." },
];

export default function ProgressStep({ progress, setProgress, onComplete }) {
  const [visibleLogs, setVisibleLogs] = useState([]);
  const logEndRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    let i = 0;
    const total = STEPS_LOG.length;
    const interval = setInterval(() => {
      i += 1;
      if (i > total) {
        clearInterval(interval);
        setProgress(100);
        if (!completedRef.current) {
          completedRef.current = true;
          setTimeout(onComplete, 700);
        }
        return;
      }
      setVisibleLogs((prev) => [...prev, STEPS_LOG[i - 1]]);
      setProgress(Math.round((i / total) * 100));
    }, 320);

    return () => clearInterval(interval);
  }, [setProgress, onComplete]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [visibleLogs]);

  const currentAction = visibleLogs[visibleLogs.length - 1]?.text?.replace(/^[▶✓•]\s+/, "") || "Preparing…";

  return (
    <div className="p-10 h-full flex flex-col">
      <div>
        <div className="flex items-center gap-2">
          <Loader2 className="w-4 h-4 text-teal-600 animate-spin" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-teal-700">Installing</span>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-2">Installing PrintKiosk…</h2>
        <p className="text-xs text-slate-500 mt-1">Do not close this window. This usually takes under a minute.</p>
      </div>

      {/* Progress bar */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-slate-500 truncate max-w-[70%]" data-testid="install-current-action">
            {currentAction}
          </span>
          <span className="text-sm font-bold text-slate-900 font-mono tabular-nums" data-testid="install-progress-percent">
            {progress}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Terminal log */}
      <div className="mt-6 flex-1 rounded-xl bg-[#0b1220] border border-slate-800 overflow-hidden flex flex-col shadow-lg">
        <div className="px-4 py-2 border-b border-slate-800 flex items-center gap-2 flex-shrink-0">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold ml-2">
            install.log
          </span>
        </div>
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed" data-testid="install-log">
          {visibleLogs.map((line, idx) => (
            <div
              key={idx}
              className={
                line.tone === "done"
                  ? "text-emerald-400"
                  : line.tone === "warn"
                  ? "text-amber-400"
                  : "text-slate-300"
              }
            >
              {line.text}
            </div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>
    </div>
  );
}
