import React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * InstallerFooter — the fixed bottom nav bar (Cancel · Back · Next / Install / Finish).
 * Extracted from Installer to remove nested-ternary + reduce complexity.
 */
export default function InstallerFooter({
  isFirst,
  isProgress,
  isComplete,
  canProceed,
  nextButtonLabel,
  onCancel,
  onBack,
  onNext,
  onFinish,
}) {
  const showBack = !isFirst && !isProgress && !isComplete;
  const showNext = !isComplete;
  const nextEnabled = canProceed && !isProgress;

  const nextClasses = nextEnabled
    ? "bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/25 hover:shadow-lg hover:shadow-teal-600/30"
    : "bg-slate-200 text-slate-400 cursor-not-allowed";

  return (
    <footer className="h-[68px] border-t border-slate-200 bg-slate-50 flex items-center justify-between px-8 flex-shrink-0">
      <button
        onClick={onCancel}
        data-testid="installer-cancel-btn"
        className="text-sm font-medium text-slate-500 hover:text-slate-700 inline-flex items-center gap-1.5 transition-colors"
        disabled={isProgress}
      >
        <X className="w-4 h-4" />
        Cancel
      </button>

      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack}
            data-testid="installer-back-btn"
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
        )}
        {showNext && (
          <button
            onClick={onNext}
            data-testid="installer-next-btn"
            disabled={!nextEnabled}
            className={`px-5 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-all ${nextClasses}`}
          >
            {nextButtonLabel}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
        {isComplete && (
          <button
            onClick={onFinish}
            data-testid="installer-finish-btn"
            className="px-6 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-md shadow-teal-600/25 transition-all"
          >
            Launch PrintKiosk
          </button>
        )}
      </div>
    </footer>
  );
}
