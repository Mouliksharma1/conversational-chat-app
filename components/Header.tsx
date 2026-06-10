"use client";

import { MessageCircle, Trash2, Wifi, WifiOff } from "lucide-react";

interface HeaderProps {
  messageCount: number;
  onClear: () => void;
  isOnline?: boolean;
}

export default function Header({ messageCount, onClear, isOnline = true }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg-secondary)] flex-shrink-0">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-[var(--accent)] flex items-center justify-center shadow-[0_0_12px_var(--accent-glow)]">
          <img src="/favicon.ico" alt=""/>
        </div>
        <div>
          <h1 className="text-sm font-semibold text-[var(--text-primary)] leading-tight">
            PrimeScore Bot
          </h1>
          <div className="flex items-center gap-1">
            {isOnline ? (
              <Wifi size={9} className="text-emerald-400" />
            ) : (
              <WifiOff size={9} className="text-red-400" />
            )}
            <span className="text-[10px] text-[var(--text-muted)]">
              {isOnline ? "Connected" : "Offline"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {messageCount > 0 && (
          <span className="text-[10px] text-[var(--text-muted)] hidden sm:block">
            {messageCount} message{messageCount !== 1 ? "s" : ""}
          </span>
        )}
        {messageCount > 0 && (
          <button
            onClick={onClear}
            title="Clear conversation"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all duration-150 cursor-pointer"
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>
    </header>
  );
}
