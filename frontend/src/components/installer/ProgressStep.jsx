import React, { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

// Each log entry has a stable `id` so React keys are stable across renders.
const STEPS_LOG = [
  { id: "prep", tone: "info", text: "▶  Preparing installation…" },
  { id: "mkdir", tone: "info", text: "▶  Creating install directory: C:\\Program Files\\Flux Technologies\\PrintKiosk" },
  { id: "core-x", tone: "info", text: "▶  Extracting PrintKiosk Core Engine…" },
  { id: "core-done", tone: "done", text: "✓  Core Engine extracted (42.8 MB)" },
  { id: "upd-x", tone: "info", text: "▶  Extracting Auto-Update Service…" },
  { id: "upd-done", tone: "done", text: "✓  Auto-Update Service ready" },
  { id: "svc-reg", tone: "info", text: "▶  Registering Windows Background Service (PrintKioskAgent)…" },
  { id: "svc-done", tone: "done", text: "✓  Service registered · start type: auto" },
  { id: "gs-x", tone: "info", text: "▶  Installing Ghostscript PDF engine…" },
  { id: "sumatra-x", tone: "info", text: "▶  Installing SumatraPDF silent print module…" },
  { id: "pdf-done", tone: "done", text: "✓  PDF pipeline configured" },
  { id: "aes-x", tone: "info", text: "▶  Installing AES-GCM decryption libraries…" },
  { id: "aes-done", tone: "done", text: "✓  Cryptography module hardened" },
  { id: "tray-x", tone: "info", text: "▶  Provisioning system tray hook…" },
  { id: "tray-done", tone: "done", text: "✓  Tray hook installed" },
  { id: "cfg-w", tone: "info", text: "▶  Writing config: config\\agent.yaml" },
  { id: "fw-x", tone: "info", text: "▶  Registering firewall rules for polling API…" },
  { id: "fw-done", tone: "done", text: "✓  Firewall rules added (outbound 443)" },
  { id: "sm-x", tone: "info", text: "▶  Creating Start Menu shortcuts…" },
  { id: "desk-skip", tone: "warn", text: "•  Skipping desktop shortcut (deselected)" },
  { id: "verify-x", tone: "info", text: "▶  Verifying installation integrity…" },
  { id: "verify-done", tone: "done", text: "✓  SHA-256 verified for all installed modules" },
  { id: "final", tone: "done", text: "✓  Installation completed successfully." },
];

const TONE_STYLES = {
  done: "text-emerald-400",
  warn: "text-amber-400",
  info: "text-slate-300",
};

function LogLine({ line }) {
  return <div className={TONE_STYLES[line.tone] || TONE_STYLES.info}>{line.text}</div>;
}

function InstallLog({ lines, endRef }) {
  return (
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
        {lines.map((line) => (
          <LogLine key={line.id} line={line} />
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
}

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

      <InstallLog lines={visibleLogs} endRef={logEndRef} />
    </div>
  );
}
