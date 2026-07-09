import React from "react";
import { Folder, HardDrive } from "lucide-react";

export default function LocationStep({ installPath, setInstallPath }) {
  return (
    <div className="p-10 h-full flex flex-col">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Install Location</h2>
        <p className="text-xs text-slate-500 mt-1">
          Setup will install PrintKiosk in the folder below. To choose another, edit the path.
        </p>
      </div>

      <div className="mt-8">
        <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 block mb-2">
          Destination folder
        </label>
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-2.5 border border-slate-300 rounded-lg bg-white focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
            <Folder className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              value={installPath}
              onChange={(e) => setInstallPath(e.target.value)}
              data-testid="install-path-input"
              className="flex-1 outline-none text-sm font-mono text-slate-800 bg-transparent"
              spellCheck={false}
            />
          </div>
          <button
            data-testid="install-browse-btn"
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors"
            onClick={() => {
              // Mock: cycle a few paths
              const paths = [
                "C:\\Program Files\\Flux Technologies\\PrintKiosk",
                "D:\\Apps\\PrintKiosk",
                "C:\\Users\\Public\\PrintKiosk",
              ];
              const idx = paths.indexOf(installPath);
              setInstallPath(paths[(idx + 1) % paths.length]);
            }}
          >
            Browse…
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">Disk usage</div>
        <div className="grid grid-cols-2 gap-3">
          <StatBox label="Space required" value="85.8 MB" tone="teal" />
          <StatBox label="Space available" value="128.4 GB" tone="slate" />
        </div>
      </div>

      <div className="mt-auto p-4 rounded-lg bg-slate-50 border border-slate-200">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-500 flex-shrink-0">
            <HardDrive className="w-4 h-4" />
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The installer will create sub-folders inside the destination for logs, cached artifacts, and the
            Windows service registration. You can uninstall cleanly via the About dialog inside the agent app.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, tone }) {
  const tones = {
    teal: "bg-teal-50 border-teal-200 text-teal-900",
    slate: "bg-white border-slate-200 text-slate-900",
  };
  return (
    <div className={`p-4 rounded-xl border ${tones[tone]}`}>
      <div className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">{label}</div>
      <div className="text-2xl font-bold font-mono tabular-nums mt-1">{value}</div>
    </div>
  );
}
