# Converse — Conversational Chat Application

A clean, real-time streaming chat interface built with Next.js 15, React, and Tailwind CSS.

## Features

- **Streaming responses** — tokens render progressively as they arrive from the backend
- **Conversation restoration** — history is fetched from the backend on every load/refresh
- **Loading states** — animated typing indicator while waiting for the first chunk; blinking cursor during streaming
- **Stop generation** — cancel an in-progress stream at any time
- **Responsive layout** — works on mobile and desktop
- **Suggestion chips** — quick-start prompts on the empty state screen
- **Error handling** — user-friendly error banners on API failures

---

## Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
git clone <your-repo-url>
cd chat-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

```
chat-app/
├── app/
│   ├── layout.tsx          # Root layout + Google Fonts
│   ├── page.tsx            # Main chat page — all state lives here
│   └── globals.css         # Design tokens (CSS vars), animations, scrollbar
│
├── components/
│   ├── Header.tsx          # App bar with title and clear button
│   ├── MessageBubble.tsx   # Individual message — user & assistant variants
│   ├── TypingIndicator.tsx # Animated dots shown while awaiting first chunk
│   ├── ChatInput.tsx       # Textarea + send/stop button
│   └── EmptyState.tsx      # Welcome screen with suggestion chips
│
├── lib/
│   └── api.ts              # All API calls: fetchConversation, sendMessageStream
│
└── README.md
```

---

## Architecture Notes

### State Management
All state is colocated in `app/page.tsx`. No external state library was needed at this scope — React's `useState` and `useCallback` are sufficient. If the app grows (multiple conversations, user auth), Zustand would be a natural next step.

### Streaming
`sendMessageStream` in `lib/api.ts` uses the Fetch API's `ReadableStream` interface. Chunks are decoded with `TextDecoder` and appended to the assistant message in state via an immutable update. An `abortRef` boolean lets the user stop streaming without needing the AbortController (since the backend doesn't send a signal — we just stop processing chunks).

### Conversation Restoration
On mount, `fetchConversation()` hits `GET /conversation`. The backend returns history in-memory, so it persists across page refreshes within a session. Each restored message is given a stable `id` via `uuid` if one isn't already present.

### Design
Dark-mode-first with a purple accent (`#7c6ff7`). CSS custom properties for the full token system — easy to retheme. Animations are minimal and purposeful: message fade-in, streaming cursor blink, typing dots pulse.
