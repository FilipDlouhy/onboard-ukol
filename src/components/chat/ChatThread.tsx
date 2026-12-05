"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import type { Locale } from "@/lib/i18n";
import { LIMITS, type ChatMessage, type ConversationStatus } from "@/lib/types";
import { getTranslations, type Translations } from "@/content/translations";

type Labels = Translations["chatThread"];

type Props = {
  locale: Locale;
  messages: ChatMessage[];
  status: ConversationStatus;
  // Shown optimistically until the server confirms the message.
  pendingText: string | null;
  busy: boolean;
  error: string | null;
  // Resolves to false when sending failed.
  onSend: (content: string) => Promise<boolean>;
};

export function ChatThread({
  locale,
  messages,
  status,
  pendingText,
  busy,
  error,
  onSend,
}: Props) {
  const t = getTranslations(locale).chatThread;
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages.length, pendingText, busy]);

  async function submit() {
    const content = draft.trim();
    if (!content || busy) return;
    setDraft("");
    // On failure the text comes back, unless the visitor has started typing something new.
    if (!(await onSend(content))) setDraft((current) => current || content);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    submit();
  }

  // Enter sends (not mid-IME-composition), Shift+Enter adds a line, as in most chat apps.
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="flex flex-col">
      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        aria-label={t.log}
        className="flex max-h-[26rem] min-h-[16rem] flex-col gap-3 overflow-y-auto px-5 py-5 sm:px-7"
      >
        {messages.map((message) => (
          <Bubble key={message.id} role={message.role} labels={t}>
            {message.content}
          </Bubble>
        ))}

        {pendingText && (
          <Bubble role="user" labels={t}>
            {pendingText}
          </Bubble>
        )}

        {busy && (
          <div className="flex items-center gap-1.5 self-start bg-surface px-4 py-3.5">
            <span className="sr-only">{t.typing}</span>
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                aria-hidden
                className="size-1.5 animate-dot bg-ink"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </div>
        )}

        {status === "waiting_owner" && !busy && (
          <p className="self-center border-l-4 border-accent bg-accent-soft px-3.5 py-2 text-center text-sm text-ink">
            {t.handedOver}
          </p>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="mx-5 mb-3 border-l-4 border-danger bg-danger/10 px-3.5 py-2 text-sm sm:mx-7"
        >
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t-2 border-ink p-3 sm:p-4"
      >
        <label className="sr-only" htmlFor="chat-message">
          {t.yourMessage}
        </label>
        <textarea
          id="chat-message"
          rows={1}
          value={draft}
          maxLength={LIMITS.messageMax}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.placeholder}
          className="max-h-32 min-h-11 flex-1 resize-none border-2 border-line bg-white px-3.5 py-2.5 text-base placeholder:text-muted/70 focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          className="h-11 shrink-0 bg-accent px-4 text-sm font-bold text-white transition-colors hover:bg-ink disabled:opacity-40"
        >
          {t.send}
        </button>
      </form>
    </div>
  );
}

function Bubble({
  role,
  labels,
  children,
}: {
  role: ChatMessage["role"];
  labels: Labels;
  children: string;
}) {
  const isUser = role === "user";
  return (
    <div
      className={`max-w-[85%] whitespace-pre-wrap break-words px-4 py-2.5 text-[15px] leading-relaxed ${
        isUser
          ? "self-end bg-ink text-white"
          : "self-start border-l-4 border-accent bg-surface text-ink"
      }`}
    >
      <span className="sr-only">{isUser ? labels.you : labels.assistant}</span>
      {children}
    </div>
  );
}
