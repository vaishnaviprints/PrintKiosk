import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import DesktopWindow from "@/components/DesktopWindow";
import WelcomeStep from "@/components/installer/WelcomeStep";
import LicenseStep from "@/components/installer/LicenseStep";
import ComponentsStep from "@/components/installer/ComponentsStep";
import LocationStep from "@/components/installer/LocationStep";
import ProgressStep from "@/components/installer/ProgressStep";
import CompleteStep from "@/components/installer/CompleteStep";
import InstallerSidebar from "@/components/installer/InstallerSidebar";
import InstallerFooter from "@/components/installer/InstallerFooter";
import useInstallerFlow from "@/hooks/useInstallerFlow";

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
  const flow = useInstallerFlow(STEPS);

  const cancel = () => navigate("/");
  const finish = () => navigate("/agent");

  return (
    <div className="min-h-screen bg-[#eef1f6] flex items-center justify-center py-10 px-4">
      <DesktopWindow
        title="PrintKiosk Setup"
        subtitle="v0.3.0 · Powered by Flux Technologies"
        style={{ width: "880px", height: "620px" }}
        testId="installer-window"
      >
        <div className="flex flex-1 overflow-hidden">
          <InstallerSidebar steps={STEPS} currentIdx={flow.stepIdx} />

          <main className="flex-1 flex flex-col bg-white relative overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={flow.step.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                  className="h-full"
                >
                  <StepContent flow={flow} />
                </motion.div>
              </AnimatePresence>
            </div>

            <InstallerFooter
              isFirst={flow.isFirst}
              isProgress={flow.isProgress}
              isComplete={flow.isComplete}
              canProceed={flow.canProceed}
              nextButtonLabel={flow.nextButtonLabel}
              onCancel={cancel}
              onBack={flow.prevStep}
              onNext={flow.nextStep}
              onFinish={finish}
            />
          </main>
        </div>
      </DesktopWindow>
    </div>
  );
}

function StepContent({ flow }) {
  switch (flow.step.id) {
    case "welcome":
      return <WelcomeStep />;
    case "license":
      return (
        <LicenseStep accepted={flow.licenseAccepted} setAccepted={flow.setLicenseAccepted} />
      );
    case "components":
      return <ComponentsStep components={flow.components} setComponents={flow.setComponents} />;
    case "location":
      return <LocationStep installPath={flow.installPath} setInstallPath={flow.setInstallPath} />;
    case "progress":
      return (
        <ProgressStep
          progress={flow.installProgress}
          setProgress={flow.setInstallProgress}
          onComplete={flow.advance}
        />
      );
    case "complete":
      return <CompleteStep />;
    default:
      return null;
  }
}
