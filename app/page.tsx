"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import Header from "@/components/Header";
import MessageBubble from "@/components/MessageBubble";
import TypingIndicator from "@/components/TypingIndicator";
import ChatInput from "@/components/ChatInput";
import EmptyState from "@/components/EmptyState";
import { Message, fetchConversation, sendMessageStream } from "@/lib/api";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);       // waiting for first chunk
  const [isStreaming, setIsStreaming] = useState(false);    // actively streaming
  const [isRestoring, setIsRestoring] = useState(true);    // loading history
  const [error, setError] = useState<string | null>(null);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const abortRef = useRef<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Restore conversation on mount
  useEffect(() => {
    (async () => {
      try {
        const history = await fetchConversation();
        if (history.length > 0) {
          // Ensure each message has an id
          setMessages(
            history.map((m) => ({ ...m, id: m.id || uuidv4() }))
          );
        }
      } catch {
        // Silently ignore history restore failures (backend may be cold)
      } finally {
        setIsRestoring(false);
      }
    })();
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = useCallback(async () => {
    const text = input.trim();
    if (!text || isLoading || isStreaming) return;

    setError(null);
    setInput("");
    abortRef.current = false;

    // Optimistically add user message
    const userMsg: Message = {
      id: uuidv4(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    
    const assistantId = uuidv4();
    setStreamingId(assistantId);

    const assistantMsg: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    let firstChunk = true;

    await sendMessageStream(
      text,
      (chunk) => {
        if (abortRef.current) return;
        if (firstChunk) {
          firstChunk = false;
          setIsLoading(false);
          setIsStreaming(true);
          setMessages((prev) => [...prev, assistantMsg]);
        }
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: m.content + chunk } : m
          )
        );
      },
      () => {
        // Done
        setIsStreaming(false);
        setStreamingId(null);
        setIsLoading(false);
      },
      (err) => {
        setIsStreaming(false);
        setStreamingId(null);
        setIsLoading(false);
        setError(err.message || "Something went wrong. Please try again.");
        // Remove empty assistant placeholder if no content came through
        setMessages((prev) =>
          prev.filter((m) => !(m.id === assistantId && m.content === ""))
        );
      }
    );
  }, [input, isLoading, isStreaming]);

  const handleStop = () => {
    abortRef.current = true;
    setIsStreaming(false);
    setStreamingId(null);
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
  };

  const handleSuggestion = (text: string) => {
    setInput(text);
    // Focus textarea
    setTimeout(() => {
      const ta = document.querySelector("textarea");
      ta?.focus();
    }, 50);
  };

  const isEmpty = messages.length === 0 && !isRestoring;

  return (
    <div
      className="flex flex-col h-screen"
      style={{ background: "var(--bg-primary)" }}
    >
      <Header
        messageCount={messages.length}
        onClear={handleClear}
      />

      {/* Messages area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto"
        style={{ minHeight: 0 }}
      >
        {isRestoring ? (
          <div className="flex items-center justify-center h-full gap-2 text-[var(--text-muted)]">
            <RefreshCw size={14} className="animate-spin" />
            <span className="text-sm">Restoring conversation…</span>
          </div>
        ) : isEmpty ? (
          <EmptyState onSuggestion={handleSuggestion} />
        ) : (
          <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-4">
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                isStreaming={msg.id === streamingId && isStreaming}
              />
            ))}

            {/* Show typing dots while waiting for first chunk */}
            {isLoading && <TypingIndicator />}

            {/* Error banner */}
            {error && (
              <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm message-enter">
                <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div
        className="flex-shrink-0 border-t border-[var(--border)]"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-2xl mx-auto">
          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            onStop={handleStop}
            disabled={isLoading || isStreaming}
            isStreaming={isStreaming}
          />
        </div>
      </div>
    </div>
  );
}
