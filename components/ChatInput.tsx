"use client";

import { useRef, useEffect } from "react";
import { Send, Square } from "lucide-react";

interface ChatInputProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  disabled: boolean;
  isStreaming?: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  onStop,
  disabled,
  isStreaming,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 160) + "px";
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSubmit();
    }
  };

  const canSend = !disabled && value.trim().length > 0;

  return (
    <div className="px-4 pb-2 pt-2">
      <div
        className={`flex items-center gap-2 rounded-2xl border bg-[var(--bg-input)] transition-all duration-200 px-4 py-3 ${
          canSend || isStreaming
            ? "border-[var(--accent)] shadow-[0_0_0_1px_var(--accent-glow)]"
            : "border-[var(--border)]"
        }`}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message… (Enter to send, Shift+Enter for new line)"
          disabled={disabled && !isStreaming}
          rows={1}
          className="flex-1 bg-transparent resize-none outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] leading-relaxed min-h-[24px] max-h-[160px] overflow-y-auto disabled:opacity-50"
        />

        {isStreaming ? (
          <button
            onClick={onStop}
            className="flex-shrink-0 w-8 h-8 rounded-xl bg-[var(--border)] hover:bg-red-500/20 border border-[var(--border)] hover:border-red-500/50 flex items-center justify-center transition-all duration-150 cursor-pointer"
            title="Stop generating"
          >
            <Square size={13} className="text-[var(--text-secondary)] fill-current" />
          </button>
        ) : (
          <button
            onClick={onSubmit}
            disabled={!canSend}
            className="btn-send flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 bg-[var(--accent)] hover:bg-[var(--accent-dim)]"
          >
            <Send size={13} className="text-white translate-x-px" />
          </button>
        )}
      </div>

      
    </div>
  );
}
