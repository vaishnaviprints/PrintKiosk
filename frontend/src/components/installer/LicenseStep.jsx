import React from "react";
import { FileText, Check } from "lucide-react";
import LicenseText from "@/components/installer/LicenseText";

export default function LicenseStep({ accepted, setAccepted }) {
  return (
    <div className="p-10 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">License Agreement</h2>
          <p className="text-xs text-slate-500">Please read the terms &amp; conditions before continuing.</p>
        </div>
      </div>

      <div className="mt-6 flex-1 border border-slate-200 rounded-xl bg-slate-50/50 overflow-hidden flex flex-col">
        <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">Terms of Use</span>
          <span className="text-[10px] text-slate-400 font-mono">rev. 2026-01</span>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 text-xs leading-relaxed text-slate-600 space-y-3">
          <LicenseText />
        </div>
      </div>

      <AcceptRow accepted={accepted} setAccepted={setAccepted} />
    </div>
  );
}

function AcceptRow({ accepted, setAccepted }) {
  const containerClasses = accepted
    ? "bg-teal-50 border-teal-200"
    : "bg-white border-slate-200 hover:border-slate-300";
  const boxClasses = accepted
    ? "bg-teal-600 border-teal-600"
    : "bg-white border border-slate-300";

  return (
    <label
      htmlFor="license-accept"
      data-testid="license-accept-row"
      className={`mt-4 flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${containerClasses}`}
    >
      <div
        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all ${boxClasses}`}
      >
        {accepted && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </div>
      <input
        id="license-accept"
        type="checkbox"
        checked={accepted}
        onChange={(e) => setAccepted(e.target.checked)}
        className="sr-only"
        data-testid="license-accept-checkbox"
      />
      <div className="flex-1">
        <div className="text-sm font-semibold text-slate-900">
          I have read and accept the terms of the License Agreement.
        </div>
        <div className="text-xs text-slate-500 mt-0.5">You must accept to proceed with installation.</div>
      </div>
    </label>
  );
}
