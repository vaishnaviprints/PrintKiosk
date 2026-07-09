import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import DesktopWindow from "@/components/DesktopWindow";
import PrintKioskLogo from "@/components/PrintKioskLogo";
import FluxLogo from "@/components/FluxLogo";
import WelcomeStep from "@/components/installer/WelcomeStep";
import LicenseStep from "@/components/installer/LicenseStep";
import ComponentsStep from "@/components/installer/ComponentsStep";
import LocationStep from "@/components/installer/LocationStep";
import ProgressStep from "@/components/installer/ProgressStep";
import CompleteStep from "@/components/installer/CompleteStep";

const STEPS = [
  { id: "welcome", label: "Welcome" },
  { id: "license", label: "License Agreement" },
  { id: "components", label: "Choose Components" },
  { id: "location", label: "Install Location" },
  { id: "progress", label: "Installing" },
  { id: "complete", label: "Complete" },
];

export default function Installer() {
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState(0);
  const [licenseAccepted, setLicenseAccepted] = useState(false);
  const [components, setComponents] = useState({
    core: true,
    autoupdate: true,
    tray: true,
    winservice: true,
    ghostscript: true,
    sumatra: true,
    encryption: true,
    shortcuts: false,
  });
  const [installPath, setInstallPath] = useState("C:\\Program Files\\Flux Technologies\\PrintKiosk");
  const [installProgress, setInstallProgress] = useState(0);

  const step = STEPS[stepIdx];
  const isLast = stepIdx === STEPS.length - 1;
  const isFirst = stepIdx === 0;
  const isProgress = step.id === "progress";
  const isComplete = step.id === "complete";

  const canProceed = () => {
    if (step.id === "license") return licenseAccepted;
    if (step.id === "progress") return installProgress >= 100;
    return true;
  };

  const nextStep = () => {
    if (!canProceed()) return;
    if (stepIdx < STEPS.length - 1) setStepIdx(stepIdx + 1);
  };
  const prevStep = () => {
    if (stepIdx > 0) setStepIdx(stepIdx - 1);
  };
  const cancel = () => navigate("/");
  const finish = () => navigate("/agent");

  const renderStep = () => {
    switch (step.id) {
      case "welcome": return <WelcomeStep />;
      case "license": return <LicenseStep accepted={licenseAccepted} setAccepted={setLicenseAccepted} />;
      case "components": return <ComponentsStep components={components} setComponents={setComponents} />;
      case "location": return <LocationStep installPath={installPath} setInstallPath={setInstallPath} />;
      case "progress": return <ProgressStep progress={installProgress} setProgress={setInstallProgress} onComplete={() => setStepIdx(stepIdx + 1)} />;
      case "complete": return <CompleteStep onFinish={finish} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#eef1f6] flex items-center justify-center py-10 px-4">
      <DesktopWindow
        title="PrintKiosk Setup"
        subtitle="v0.3.0 · Powered by Flux Technologies"
        style={{ width: "880px", height: "620px" }}
        testId="installer-window"
      >
        <div className="flex flex-1 overflow-hidden">
          {/* Left sidebar — brand + step tracker */}
          <aside
            className="w-[280px] relative overflow-hidden flex flex-col p-8 text-white flex-shrink-0"
            style={{
              background:
                "linear-gradient(160deg, #0b1220 0%, #0f2027 45%, #134e4a 100%)",
            }}
          >
            {/* Ambient decoration */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-teal-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-teal-300/10 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")" }} />

            <div className="relative z-10">
              <PrintKioskLogo size="md" variant="mono" />
            </div>

            <div className="relative z-10 mt-10 flex-1">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-4">Setup progress</div>
              <ol className="space-y-3">
                {STEPS.map((s, i) => {
                  const active = i === stepIdx;
                  const done = i < stepIdx;
                  return (
                    <li key={s.id} className="flex items-center gap-3">
                      <div
                        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                          active
                            ? "bg-teal-400 text-slate-900 border-teal-300 shadow-md shadow-teal-500/30"
                            : done
                            ? "bg-teal-500/20 text-teal-300 border-teal-500/40"
                            : "bg-white/5 text-white/40 border-white/10"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          active ? "text-white" : done ? "text-white/60" : "text-white/40"
                        }`}
                      >
                        {s.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="relative z-10 space-y-3">
              <p className="text-[10px] leading-relaxed text-white/40">
                By continuing, you agree to the terms & conditions of PrintKiosk, a product of Flux Technologies.
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <FluxLogo variant="mono" />
              </div>
            </div>
          </aside>

          {/* Right content pane */}
          <main className="flex-1 flex flex-col bg-white relative overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                  className="h-full"
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer nav */}
            <footer className="h-[68px] border-t border-slate-200 bg-slate-50 flex items-center justify-between px-8 flex-shrink-0">
              <button
                onClick={cancel}
                data-testid="installer-cancel-btn"
                className="text-sm font-medium text-slate-500 hover:text-slate-700 inline-flex items-center gap-1.5 transition-colors"
                disabled={isProgress}
              >
                <X className="w-4 h-4" />
                Cancel
              </button>

              <div className="flex items-center gap-3">
                {!isFirst && !isProgress && !isComplete && (
                  <button
                    onClick={prevStep}
                    data-testid="installer-back-btn"
                    className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                )}
                {!isComplete && (
                  <button
                    onClick={nextStep}
                    data-testid="installer-next-btn"
                    disabled={!canProceed() || isProgress}
                    className={`px-5 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-all ${
                      canProceed() && !isProgress
                        ? "bg-teal-600 hover:bg-teal-700 text-white shadow-md shadow-teal-600/25 hover:shadow-lg hover:shadow-teal-600/30"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {stepIdx === STEPS.length - 2 ? "Install" : step.id === "location" ? "Install" : "Next"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
                {isComplete && (
                  <button
                    onClick={finish}
                    data-testid="installer-finish-btn"
                    className="px-6 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-md shadow-teal-600/25 transition-all"
                  >
                    Launch PrintKiosk
                  </button>
                )}
              </div>
            </footer>
          </main>
        </div>
      </DesktopWindow>
    </div>
  );
}
