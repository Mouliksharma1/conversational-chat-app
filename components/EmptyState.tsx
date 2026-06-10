"use client";

import { MessageCircle, Zap, RefreshCw, Layers } from "lucide-react";

const SUGGESTIONS = [
  "What can you help me with today?",
  "Explain how streaming works in web apps",
  "Write a short poem about the night sky",
  "What's the difference between REST and GraphQL?",
];

interface EmptyStateProps {
  onSuggestion: (text: string) => void;
}

export default function EmptyState({ onSuggestion }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-8">
      {/* Logo mark */}
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center shadow-[0_0_40px_var(--accent-glow)]">
          <MessageCircle size={28} className="text-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[var(--bg-primary)] flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
          Start a conversation
        </h2>
        <p className="text-sm text-[var(--text-secondary)] max-w-xs">
          Ask anything — responses stream in real-time and your history is saved.
        </p>
      </div>

      {/* Feature pills */}
      <div className="flex flex-wrap justify-center gap-2 max-w-sm">
        {[
          { icon: Zap, label: "Streaming responses" },
          { icon: RefreshCw, label: "History restored on refresh" },
          { icon: Layers, label: "Continuous conversation" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border)] text-xs text-[var(--text-secondary)]"
          >
            <Icon size={11} className="text-[var(--accent)]" />
            {label}
          </div>
        ))}
      </div>

      {/* Suggestion chips */}
      <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onSuggestion(s)}
            className="text-left px-3.5 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-glow)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200 cursor-pointer"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
