import React, { useState } from "react";
import { motion } from "framer-motion";
import { X, Copy, Check, Server, Key, Timer, Printer } from "lucide-react";

export default function SettingsModal({ onClose }) {
  const [apiUrl, setApiUrl] = useState("https://node-api-staging.up.railway.app");
  const [agentKey] = useState("spa_9f3a8b6c1e4d7a2f6f3a");
  const [pollInterval, setPollInterval] = useState(4);
  const [bwPrinter, setBwPrinter] = useState("Canon LBP2900B");
  const [colorPrinter, setColorPrinter] = useState("HP LaserJet Color M480");
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(agentKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Failed to copy agent key to clipboard:", error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={onClose}
      data-testid="settings-modal"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-lg tracking-tight">Settings</h3>
            <p className="text-xs text-slate-500">Configure the agent connection & printers.</p>
          </div>
          <button
            onClick={onClose}
            data-testid="settings-close-btn"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          <Field label="API URL" icon={<Server className="w-3.5 h-3.5" />}>
            <input
              type="text"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              data-testid="settings-api-url"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none text-sm font-mono text-slate-800"
            />
          </Field>

          <Field label="Agent Key" icon={<Key className="w-3.5 h-3.5" />}>
            <div className="flex gap-2">
              <input
                type={showKey ? "text" : "password"}
                value={agentKey}
                readOnly
                data-testid="settings-agent-key"
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 outline-none text-sm font-mono text-slate-800 bg-slate-50"
              />
              <button
                onClick={() => setShowKey((s) => !s)}
                className="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700"
              >
                {showKey ? "Hide" : "Show"}
              </button>
              <button
                onClick={copyKey}
                data-testid="settings-copy-key-btn"
                className="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5">
              Provisioned once at registration. Rotate from the admin console if compromised.
            </p>
          </Field>

          <Field label="Poll interval (seconds)" icon={<Timer className="w-3.5 h-3.5" />}>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={2}
                max={20}
                value={pollInterval}
                onChange={(e) => setPollInterval(parseInt(e.target.value, 10))}
                data-testid="settings-poll-interval"
                className="flex-1 accent-teal-600"
              />
              <span className="text-sm font-bold font-mono tabular-nums text-slate-900 w-10 text-right">
                {pollInterval}s
              </span>
            </div>
          </Field>

          <div className="grid grid-cols-1 gap-4 pt-2 border-t border-slate-100">
            <Field label="Default B&W printer" icon={<Printer className="w-3.5 h-3.5" />}>
              <select
                value={bwPrinter}
                onChange={(e) => setBwPrinter(e.target.value)}
                data-testid="settings-bw-printer"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm text-slate-800 bg-white"
              >
                <option>Canon LBP2900B</option>
                <option>HP LaserJet M1005</option>
                <option>Epson EcoTank L3210</option>
              </select>
            </Field>
            <Field label="Default colour printer" icon={<Printer className="w-3.5 h-3.5" />}>
              <select
                value={colorPrinter}
                onChange={(e) => setColorPrinter(e.target.value)}
                data-testid="settings-color-printer"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm text-slate-800 bg-white"
              >
                <option>HP LaserJet Color M480</option>
                <option>Canon PIXMA G3020</option>
                <option>Epson EcoTank L3210</option>
              </select>
            </Field>
          </div>
        </div>

        <div className="p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            data-testid="settings-save-btn"
            className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-md shadow-teal-600/25"
          >
            Save changes
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function Field({ label, icon, children }) {
  return (
    <label className="block">
      <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 mb-1.5 flex items-center gap-1.5">
        {icon}
        {label}
      </div>
      {children}
    </label>
  );
}
