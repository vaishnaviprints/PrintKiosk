import React from "react";
import { Settings, Info, Wifi, WifiOff, Bell } from "lucide-react";
import PrintKioskLogo from "@/components/PrintKioskLogo";
import FluxLogo from "@/components/FluxLogo";

export default function AgentHeader({ connected, lastPoll, onSettings, onAbout, onToggleConnect }) {
  const timeStr = lastPoll ? formatTimeAgo(lastPoll) : "—";
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-10">
      <div className="flex items-center gap-6">
        <PrintKioskLogo size="md" />
        <div className="h-8 w-px bg-slate-200" />
        <button
          data-testid="header-connection-btn"
          onClick={onToggleConnect}
          className="flex items-center gap-2.5 group"
          title="Click to toggle connection (demo)"
        >
          <div className="relative">
            <div
              className={`w-2 h-2 rounded-full ${
                connected ? "bg-emerald-500 dot-pulse" : "bg-red-500"
              }`}
            />
          </div>
          <div className="flex flex-col leading-tight text-left">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              {connected ? (
                <>
                  <Wifi className="w-3 h-3 text-emerald-600" /> Connected
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3 text-red-600" /> Offline
                </>
              )}
            </span>
            <span className="text-[10px] text-slate-400 font-mono" data-testid="header-last-poll">
              Last poll {timeStr}
            </span>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-slate-400 mr-3">
          Agent Key ·  <span className="font-mono text-slate-500">spa_••••·6f3a</span>
        </span>

        <IconButton icon={<Bell className="w-4 h-4" />} label="Notifications" testId="header-notifications-btn" badge="2" />
        <IconButton
          icon={<Info className="w-4 h-4" />}
          label="About"
          onClick={onAbout}
          testId="header-about-btn"
        />
        <IconButton
          icon={<Settings className="w-4 h-4" />}
          label="Settings"
          onClick={onSettings}
          testId="header-settings-btn"
        />

        <div className="h-8 w-px bg-slate-200 mx-2" />
        <FluxLogo />
      </div>
    </header>
  );
}

function IconButton({ icon, label, onClick, testId, badge }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      data-testid={testId}
      className="relative w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors"
    >
      {icon}
      {badge && (
        <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-teal-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}

function formatTimeAgo(date) {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000);
  if (secs < 5) return "just now";
  if (secs < 60) return `${secs}s ago`;
  const m = Math.floor(secs / 60);
  return `${m}m ago`;
}
