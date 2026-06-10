const BASE_URL = "https://mock-backend-d1c1.onrender.com";
const STREAM_URL = "https://mock-stream.onrender.com";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export interface ConversationHistory {
  messages: Message[];
}

// Fetch full conversation history
export async function fetchConversation(): Promise<Message[]> {
  const res = await fetch(`${BASE_URL}/conversation`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch conversation: ${res.status}`);
  const data = await res.json();
  // Handle various response shapes
  if (Array.isArray(data)) return data;
  if (data.messages && Array.isArray(data.messages)) return data.messages;
  if (data.conversation && Array.isArray(data.conversation)) return data.conversation;
  return [];
}

// Send a message (non-streaming)
export async function sendMessage(message: string): Promise<string> {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error(`Failed to send message: ${res.status}`);
  const data = await res.json();
  return data.response || data.message || data.content || "";
}

// Send a message with streaming
export async function sendMessageStream(
  message: string,
  onChunk: (chunk: string) => void,
  onDone: () => void,
  onError: (err: Error) => void
): Promise<void> {
  try {
    const res = await fetch(`${STREAM_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    if (!res.ok) throw new Error(`Stream request failed: ${res.status}`);
    if (!res.body) throw new Error("No response body");

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      onChunk(chunk);
    }
    onDone();
  } catch (err) {
    onError(err instanceof Error ? err : new Error("Streaming error"));
  }
}
