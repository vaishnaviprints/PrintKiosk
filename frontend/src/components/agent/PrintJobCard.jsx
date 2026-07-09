import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  FileDown,
  Unlock,
  Printer,
  CheckCircle2,
  Clock3,
  Palette,
  Layers,
  Copy,
} from "lucide-react";

const STATUS_META = {
  queued: {
    label: "Queued",
    Icon: Clock3,
    ring: "bg-slate-100 text-slate-600 border-slate-200",
    bar: "bg-slate-300",
    tone: "slate",
  },
  downloading: {
    label: "Downloading",
    Icon: FileDown,
    ring: "bg-blue-50 text-blue-700 border-blue-200",
    bar: "bg-blue-500",
    tone: "blue",
  },
  decrypting: {
    label: "Decrypting",
    Icon: Unlock,
    ring: "bg-purple-50 text-purple-700 border-purple-200",
    bar: "bg-purple-500",
    tone: "purple",
  },
  printing: {
    label: "Printing",
    Icon: Printer,
    ring: "bg-teal-50 text-teal-700 border-teal-200",
    bar: "bg-teal-600",
    tone: "teal",
  },
  completed: {
    label: "Complete",
    Icon: CheckCircle2,
    ring: "bg-emerald-50 text-emerald-700 border-emerald-200",
    bar: "bg-emerald-500",
    tone: "emerald",
  },
};

export default function PrintJobCard({ job }) {
  const meta = STATUS_META[job.status] || STATUS_META.queued;
  const StatusIcon = meta.Icon;
  const isPrinting = job.status === "printing";
  const isDecrypting = job.status === "decrypting";

  return (
    <div
      className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors"
      data-testid={`job-card-${job.id}`}
    >
      <div className="flex items-start gap-4">
        {/* File icon */}
        <div className="w-11 h-11 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
          <FileText className="w-5 h-5 text-slate-500" />
          {isDecrypting && <div className="absolute inset-0 shimmer opacity-70" />}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-900 truncate max-w-[280px]">
              {job.filename}
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5">
              {job.orderNumber}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
            <span className="inline-flex items-center gap-1">
              <Layers className="w-3 h-3" /> {job.pages}p
            </span>
            <span className="inline-flex items-center gap-1">
              <Copy className="w-3 h-3" /> {job.copies}×
            </span>
            <span className="inline-flex items-center gap-1">
              <Palette className="w-3 h-3" /> {job.color ? "Colour" : "B&W"}
            </span>
            <span className="text-slate-300">·</span>
            <span className="font-mono">{job.printer}</span>
          </div>
        </div>

        {/* Status pill */}
        <div
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${meta.ring} flex-shrink-0`}
          data-testid={`job-status-${job.id}`}
        >
          <StatusIcon className={`w-3 h-3 ${isPrinting ? "animate-pulse" : ""}`} />
          {meta.label}
        </div>
      </div>

      {/* Progress area */}
      <div className="mt-4">
        <JobStatusBody job={job} bar={meta.bar} />
      </div>
    </div>
  );
}

function JobStatusBody({ job, bar }) {
  if (job.status === "printing") return <PrintingProgress job={job} bar={bar} />;
  if (job.status === "queued") return <QueuedIndicator totalSheets={job.totalSheets} />;
  return <ProgressBar percent={job.progress} bar={bar} />;
}

function QueuedIndicator({ totalSheets }) {
  return (
    <div className="flex items-center gap-3 text-xs text-slate-500">
      <span className="inline-flex items-center gap-1.5">
        <span className="w-1 h-1 rounded-full bg-slate-400 animate-pulse" />
        <span className="w-1 h-1 rounded-full bg-slate-400 animate-pulse" style={{ animationDelay: "150ms" }} />
        <span className="w-1 h-1 rounded-full bg-slate-400 animate-pulse" style={{ animationDelay: "300ms" }} />
      </span>
      <span>Waiting for printer availability…</span>
      <span className="ml-auto font-mono text-[10px] text-slate-400">
        {totalSheets} sheets pending
      </span>
    </div>
  );
}

function ProgressBar({ percent, bar }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${bar}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="text-[10px] font-mono tabular-nums text-slate-500 w-9 text-right">
        {percent}%
      </span>
    </div>
  );
}

function PrintingProgress({ job, bar }) {
  return (
    <div className="p-3 rounded-lg bg-teal-50/60 border border-teal-100">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {/* Animated printer */}
          <div className="relative w-8 h-8 rounded-md bg-white border border-teal-200 flex items-center justify-center overflow-hidden">
            <Printer className="w-4 h-4 text-teal-700 relative z-10" />
            <motion.div
              key={job.sheetsPrinted}
              initial={{ y: -6, opacity: 0 }}
              animate={{ y: 10, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-3 bg-white border-t-2 border-teal-500 rounded-sm"
            />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] uppercase tracking-[0.15em] text-teal-700 font-bold">
              Now printing
            </div>
            <div className="text-sm font-bold text-teal-900 font-mono tabular-nums">
              Sheet <span data-testid={`sheet-counter-${job.id}`}>{job.sheetsPrinted}</span>
              <span className="text-teal-500 mx-1">/</span>
              {job.totalSheets}
            </div>
          </div>
        </div>
        <span className="text-lg font-bold text-teal-800 font-mono tabular-nums">{job.progress}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/70 overflow-hidden">
        <div
          className={`h-full ${bar} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${job.progress}%` }}
        />
      </div>
    </div>
  );
}
