import { useCallback, useState } from "react";

/**
 * useInstallerFlow — a tiny state machine for the setup wizard.
 * Owns: current step, license accept, components, install path, install progress.
 * Returns: derived flags and step navigation helpers.
 */
export default function useInstallerFlow(steps) {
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
  const [installPath, setInstallPath] = useState(
    "C:\\Program Files\\Flux Technologies\\PrintKiosk"
  );
  const [installProgress, setInstallProgress] = useState(0);

  const step = steps[stepIdx];
  const isFirst = stepIdx === 0;
  const isProgress = step.id === "progress";
  const isComplete = step.id === "complete";

  const canProceed = useCallback(() => {
    if (step.id === "license") return licenseAccepted;
    if (step.id === "progress") return installProgress >= 100;
    return true;
  }, [step.id, licenseAccepted, installProgress]);

  const nextStep = useCallback(() => {
    if (!canProceed()) return;
    setStepIdx((idx) => (idx < steps.length - 1 ? idx + 1 : idx));
  }, [canProceed, steps.length]);

  const prevStep = useCallback(() => {
    setStepIdx((idx) => (idx > 0 ? idx - 1 : idx));
  }, []);

  const advance = useCallback(() => {
    setStepIdx((idx) => (idx < steps.length - 1 ? idx + 1 : idx));
  }, [steps.length]);

  const nextButtonLabel =
    step.id === "location" || stepIdx === steps.length - 2 ? "Install" : "Next";

  return {
    // State
    step,
    stepIdx,
    licenseAccepted,
    setLicenseAccepted,
    components,
    setComponents,
    installPath,
    setInstallPath,
    installProgress,
    setInstallProgress,
    // Derived flags
    isFirst,
    isProgress,
    isComplete,
    canProceed: canProceed(),
    nextButtonLabel,
    // Actions
    nextStep,
    prevStep,
    advance,
  };
}
