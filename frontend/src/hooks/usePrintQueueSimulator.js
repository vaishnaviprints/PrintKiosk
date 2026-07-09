import { useEffect, useRef, useState } from "react";
import { simulateJob, seedQueue, seedRecent, seedPrinters } from "@/lib/mockData";

/**
 * usePrintQueueSimulator — drives the mock print pipeline.
 * Owns queue, recent-jobs history, printers, and today's counters.
 * When wiring to the real Node API, replace the tick body with a fetch loop.
 */
export default function usePrintQueueSimulator() {
  const [queue, setQueue] = useState(seedQueue());
  const [recent, setRecent] = useState(seedRecent());
  const [printers, setPrinters] = useState(seedPrinters());
  const [papersPrintedToday, setPapersPrintedToday] = useState(148);
  const [jobsToday, setJobsToday] = useState(23);
  const [lastPoll, setLastPoll] = useState(new Date());

  // Update last-poll ticker
  useEffect(() => {
    const t = setInterval(() => setLastPoll(new Date()), 4000);
    return () => clearInterval(t);
  }, []);

  // Main simulation loop — advance jobs, spawn new ones, roll completions into history
  const tickRef = useRef(0);
  useEffect(() => {
    const timer = setInterval(() => {
      tickRef.current += 1;
      advanceQueue({
        setQueue,
        setRecent,
        setJobsToday,
        setPapersPrintedToday,
        setPrinters,
      });
      if (tickRef.current % 14 === 0 && tickRef.current > 0) {
        setQueue((prev) => [...prev, generateIncomingJob()]);
      }
    }, 700);
    return () => clearInterval(timer);
  }, []);

  // Reflect active job on each printer (view-model derived from queue)
  useEffect(() => {
    setPrinters((ps) =>
      ps.map((p) => ({
        ...p,
        activeJob: queue.find((q) => q.printer === p.name && q.status === "printing") || null,
      }))
    );
  }, [queue]);

  return {
    queue,
    recent,
    printers,
    papersPrintedToday,
    jobsToday,
    lastPoll,
  };
}

function advanceQueue({ setQueue, setRecent, setJobsToday, setPapersPrintedToday, setPrinters }) {
  setQueue((prev) => {
    const updated = prev.map((job) => simulateJob(job));
    const completedNow = updated.filter((j) => j.status === "completed");
    if (completedNow.length === 0) return updated;

    // Archive completed jobs to recent history
    setRecent((r) =>
      [...completedNow.map((j) => ({ ...j, completedAt: new Date() })), ...r].slice(0, 12)
    );
    setJobsToday((n) => n + completedNow.length);
    setPapersPrintedToday((n) => n + completedNow.reduce((sum, j) => sum + j.totalSheets, 0));

    // Increment per-printer sheet counters
    setPrinters((ps) =>
      ps.map((p) => {
        const forThisPrinter = completedNow.filter((j) => j.printer === p.name);
        const added = forThisPrinter.reduce((s, j) => s + j.totalSheets, 0);
        return added > 0 ? { ...p, papersToday: p.papersToday + added } : p;
      })
    );

    return updated.filter((j) => j.status !== "completed");
  });
}

let jobCounter = 5000;
const FILE_FIXTURES = [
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
const COPIES_DIST = [1, 1, 1, 2, 2, 3];

function generateIncomingJob() {
  jobCounter += 1;
  const f = FILE_FIXTURES[Math.floor(Math.random() * FILE_FIXTURES.length)];
  const copies = COPIES_DIST[Math.floor(Math.random() * COPIES_DIST.length)];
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
