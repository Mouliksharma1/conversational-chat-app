"use client";

import { Bot } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="message-enter flex gap-3 w-full">
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[var(--bg-card)] border border-[var(--border)]">
        <Bot size={14} className="text-[var(--accent)]" />
      </div>
      <div className="bg-[var(--assistant-bubble)] border border-[var(--border)] rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-2">
          PrimeScore Bot
        </div>
        <div className="flex items-center gap-1.5 h-4">
          <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <div className="typing-dot w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
        </div>
      </div>
    </div>
  );
}
