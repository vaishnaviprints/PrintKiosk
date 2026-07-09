/**
 * Mock data + job simulator for the Agent window.
 * When real API is wired, replace these with actual polls.
 */

export function seedQueue() {
  return [
    {
      id: "job-1",
      orderNumber: "PRT-1247",
      filename: "Aadhaar_Card_Front_Back.pdf",
      pages: 2, copies: 3, totalSheets: 6,
      printer: "Canon LBP2900B",
      color: false,
      status: "printing",
      progress: 45,
      sheetsPrinted: 2,
      receivedAt: new Date(Date.now() - 45_000),
    },
    {
      id: "job-2",
      orderNumber: "PRT-1248",
      filename: "Wedding_Invite_Final.pdf",
      pages: 2, copies: 50, totalSheets: 100,
      printer: "HP LaserJet Color M480",
      color: true,
      status: "downloading",
      progress: 62,
      sheetsPrinted: 0,
      receivedAt: new Date(Date.now() - 12_000),
    },
    {
      id: "job-3",
      orderNumber: "PRT-1249",
      filename: "Resume_Sridhar.pdf",
      pages: 3, copies: 1, totalSheets: 3,
      printer: "Canon LBP2900B",
      color: false,
      status: "queued",
      progress: 0,
      sheetsPrinted: 0,
      receivedAt: new Date(Date.now() - 5_000),
    },
    {
      id: "job-4",
      orderNumber: "PRT-1250",
      filename: "Bill_Invoice_23A.pdf",
      pages: 4, copies: 2, totalSheets: 8,
      printer: "HP LaserJet Color M480",
      color: true,
      status: "decrypting",
      progress: 82,
      sheetsPrinted: 0,
      receivedAt: new Date(Date.now() - 2_000),
    },
  ];
}

export function seedRecent() {
  const mk = (n, name, sheets, minsAgo, printer) => ({
    id: `hist-${n}`,
    orderNumber: `PRT-${n}`,
    filename: name,
    totalSheets: sheets,
    completedAt: new Date(Date.now() - minsAgo * 60_000),
    printer,
    color: printer.includes("Color"),
  });
  return [
    mk(1246, "Semester_Marks.pdf", 2, 4, "Canon LBP2900B"),
    mk(1245, "Passport_Photos.zip", 1, 7, "HP LaserJet Color M480"),
    mk(1244, "Study_Notes_Ch4.pdf", 12, 11, "Canon LBP2900B"),
    mk(1243, "Application_Form.pdf", 6, 16, "Canon LBP2900B"),
    mk(1242, "Insurance_Claim.pdf", 8, 24, "HP LaserJet Color M480"),
    mk(1241, "Aadhaar_Card.pdf", 2, 32, "Canon LBP2900B"),
  ];
}

export function seedPrinters() {
  return [
    {
      id: "printer-1",
      name: "Canon LBP2900B",
      kind: "Black & White",
      status: "online",
      papersToday: 89,
      queueLength: 2,
      activeJob: null,
    },
    {
      id: "printer-2",
      name: "HP LaserJet Color M480",
      kind: "Colour",
      status: "online",
      papersToday: 59,
      queueLength: 2,
      activeJob: null,
    },
    {
      id: "printer-3",
      name: "Epson EcoTank L3210",
      kind: "Photo / A4",
      status: "offline",
      papersToday: 0,
      queueLength: 0,
      activeJob: null,
    },
  ];
}

/**
 * Advance a job's lifecycle every tick.
 * queued → downloading → decrypting → printing (sheet counter increments) → completed
 */
export function simulateJob(job) {
  const j = { ...job };
  switch (j.status) {
    case "queued":
      // Only start if progress is 0; brief hold then transition
      j.progress += 25;
      if (j.progress >= 100) {
        j.status = "downloading";
        j.progress = 0;
      }
      break;
    case "downloading":
      j.progress = Math.min(100, j.progress + Math.round(15 + Math.random() * 20));
      if (j.progress >= 100) {
        j.status = "decrypting";
        j.progress = 0;
      }
      break;
    case "decrypting":
      j.progress = Math.min(100, j.progress + Math.round(20 + Math.random() * 25));
      if (j.progress >= 100) {
        j.status = "printing";
        j.progress = 0;
        j.sheetsPrinted = 0;
      }
      break;
    case "printing": {
      // Advance sheets slowly, cap at totalSheets
      const inc = Math.max(1, Math.round(j.totalSheets / 8));
      j.sheetsPrinted = Math.min(j.totalSheets, j.sheetsPrinted + inc);
      j.progress = Math.round((j.sheetsPrinted / j.totalSheets) * 100);
      if (j.sheetsPrinted >= j.totalSheets) {
        j.status = "completed";
        j.progress = 100;
      }
      break;
    }
    case "completed":
    default:
      break;
  }
  return j;
}
