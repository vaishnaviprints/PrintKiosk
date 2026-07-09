import React, { useState } from "react";
import DesktopWindow from "@/components/DesktopWindow";
import AgentHeader from "@/components/agent/AgentHeader";
import StatsRow from "@/components/agent/StatsRow";
import LivePrintQueue from "@/components/agent/LivePrintQueue";
import PrinterStatus from "@/components/agent/PrinterStatus";
import RecentJobs from "@/components/agent/RecentJobs";
import SettingsModal from "@/components/agent/SettingsModal";
import AboutModal from "@/components/agent/AboutModal";
import usePrintQueueSimulator from "@/hooks/usePrintQueueSimulator";

/**
 * Agent — the main app window shown after installation.
 * Simulates a live print pipeline via usePrintQueueSimulator.
 * To wire the real API: swap that hook for one that polls /v1/store-print/agent/jobs.
 */
export default function Agent() {
  const {
    queue,
    recent,
    printers,
    papersPrintedToday,
    jobsToday,
    lastPoll,
  } = usePrintQueueSimulator();

  const [connected, setConnected] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const activePrinters = printers.filter((p) => p.status === "online").length;

  return (
    <div className="min-h-screen bg-[#eef1f6] py-6 px-4">
      <DesktopWindow
        title="PrintKiosk Agent"
        subtitle="v0.3.0 · Vaishnavi Printers · counter-01"
        style={{ width: "min(1280px, 95vw)", minHeight: "780px" }}
        testId="agent-window"
      >
        <AgentHeader
          connected={connected}
          lastPoll={lastPoll}
          onSettings={() => setShowSettings(true)}
          onAbout={() => setShowAbout(true)}
          onToggleConnect={() => setConnected((c) => !c)}
        />

        <div className="flex-1 overflow-y-auto bg-[#f6f7f9]">
          <div className="p-8 space-y-8">
            <StatsRow
              jobsToday={jobsToday}
              papersToday={papersPrintedToday}
              queueDepth={queue.length}
              activePrinters={activePrinters}
            />

            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 xl:col-span-8">
                <LivePrintQueue jobs={queue} />
              </div>
              <div className="col-span-12 xl:col-span-4 space-y-8">
                <PrinterStatus printers={printers} />
              </div>
            </div>

            <RecentJobs jobs={recent} />
          </div>
        </div>
      </DesktopWindow>

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
    </div>
  );
}
