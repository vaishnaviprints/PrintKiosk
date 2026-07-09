import React, { useEffect, useRef, useState } from "react";
import DesktopWindow from "@/components/DesktopWindow";
import AgentHeader from "@/components/agent/AgentHeader";
import StatsRow from "@/components/agent/StatsRow";
import LivePrintQueue from "@/components/agent/LivePrintQueue";
import PrinterStatus from "@/components/agent/PrinterStatus";
import RecentJobs from "@/components/agent/RecentJobs";
import SettingsModal from "@/components/agent/SettingsModal";
import AboutModal from "@/components/agent/AboutModal";
import { simulateJob, seedQueue, seedRecent, seedPrinters } from "@/lib/mockData";

/**
 * Agent Main Window — the app users see after installation.
 * Simulates a live print flow with mock data. When real API is wired,
 * replace mock generators with API calls.
 */
export default function Agent() {
  const [queue, setQueue] = useState(seedQueue());
  const [recent, setRecent] = useState(seedRecent());
  const [printers, setPrinters] = useState(seedPrinters());
  const [papersPrintedToday, setPapersPrintedToday] = useState(148);
  const [jobsToday, setJobsToday] = useState(23);
  const [connected, setConnected] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [lastPoll, setLastPoll] = useState(new Date());

  // Simulate polling — status ticker
  useEffect(() => {
    const t = setInterval(() => setLastPoll(new Date()), 4000);
    return () => clearInterval(t);
  }, []);

  // Auto-progress each job through statuses + increment sheet counter
  const tickRef = useRef(0);
  useEffect(() => {
    const timer = setInterval(() => {
      tickRef.current += 1;
      setQueue((prev) => {
        const updated = prev.map((job) => simulateJob(job));
        // Move completed jobs to recent
        const completedNow = updated.filter((j) => j.status === "completed" && !j._archived);
        if (completedNow.length > 0) {
          setRecent((r) => [
            ...completedNow.map((j) => ({ ...j, completedAt: new Date() })),
            ...r,
          ].slice(0, 12));
          setJobsToday((n) => n + completedNow.length);
          setPapersPrintedToday((n) => n + completedNow.reduce((sum, j) => sum + j.totalSheets, 0));
          // Update per-printer counters
          setPrinters((ps) =>
            ps.map((p) => {
              const forThisPrinter = completedNow.filter((j) => j.printer === p.name);
              const added = forThisPrinter.reduce((s, j) => s + j.totalSheets, 0);
              return added > 0 ? { ...p, papersToday: p.papersToday + added } : p;
            })
          );
          return updated
            .filter((j) => j.status !== "completed")
            .concat(completedNow.map((j) => ({ ...j, _archived: true })))
            .filter((j) => !j._archived);
        }
        return updated;
      });

      // Every ~14 ticks, add a new job to the queue
      if (tickRef.current % 14 === 0 && tickRef.current > 0) {
        setQueue((prev) => [...prev, generateIncomingJob()]);
      }
    }, 700);
    return () => clearInterval(timer);
  }, []);

  // Update per-printer live "active" state based on queue
  useEffect(() => {
    setPrinters((ps) =>
      ps.map((p) => ({
        ...p,
        activeJob: queue.find((q) => q.printer === p.name && q.status === "printing") || null,
      }))
    );
  }, [queue]);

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
              activePrinters={printers.filter((p) => p.status === "online").length}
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

let jobCounter = 5000;
function generateIncomingJob() {
  jobCounter += 1;
  const files = [
    { name: "Aadhaar_Card_Front_Back.pdf", pages: 2 },
    { name: "Semester_Timetable.docx", pages: 1 },
    { name: "Resume_Rakesh.pdf", pages: 3 },
    { name: "Bill_Invoice_23A.pdf", pages: 4 },
    { name: "Wedding_Invite.pdf", pages: 2 },
    { name: "Application_Form.pdf", pages: 6 },
    { name: "Passport_Photos.zip", pages: 1 },
    { name: "Study_Notes_Ch7.pdf", pages: 12 },
    { name: "Insurance_Claim.pdf", pages: 8 },
  ];
  const f = files[Math.floor(Math.random() * files.length)];
  const copies = [1, 1, 1, 2, 2, 3][Math.floor(Math.random() * 6)];
  const color = Math.random() > 0.7;
  return {
    id: `job-${jobCounter}`,
    orderNumber: `PRT-${1200 + jobCounter}`,
    filename: f.name,
    pages: f.pages,
    copies,
    totalSheets: f.pages * copies,
    printer: color ? "HP LaserJet Color M480" : "Canon LBP2900B",
    color,
    status: "queued",
    progress: 0,
    sheetsPrinted: 0,
    receivedAt: new Date(),
  };
}
