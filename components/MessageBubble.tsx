"use client";

import { Message } from "@/lib/api";
import { Bot, User } from "lucide-react";

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export default function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`message-enter flex gap-3 w-full ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5 ${
          isUser
            ? "bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]"
            : "bg-[var(--bg-card)] border border-[var(--border)]"
        }`}
      >
        {isUser ? (
          <User size={14} className="text-white" />
        ) : (
          <Bot size={14} className="text-[var(--accent)]" />
        )}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[75%] md:max-w-[65%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-[var(--user-bubble)] border border-[var(--user-border)] text-[var(--text-primary)] rounded-tr-sm"
            : "bg-[var(--assistant-bubble)] border border-[var(--border)] text-[var(--text-primary)] rounded-tl-sm"
        }`}
      >
        {/* Role label */}
        <div
          className={`text-[10px] font-semibold uppercase tracking-widest mb-1.5 ${
            isUser ? "text-[var(--accent)] text-right" : "text-[var(--text-muted)]"
          }`}
        >
          {isUser ? "You" : "PrimeScore Bot"}
        </div>

        {/* Content */}
        <div
          className={`whitespace-pre-wrap break-words ${
            isStreaming && !isUser ? "streaming-cursor" : ""
          }`}
        >
          {message.content || (
            <span className="text-[var(--text-muted)] italic">...</span>
          )}
        </div>
      </div>
    </div>
  );
}
