"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ApiError,
  createConversation,
  fetchConversation,
  sendMessage,
  type NewConversationInput,
} from "@/lib/api-client";
import { conversationPath, homePath, type Locale } from "@/lib/i18n";
import type { ConversationView } from "@/lib/types";
import { ChatThread } from "./ChatThread";
import { ContactForm } from "./ContactForm";
import { getTranslations } from "@/content/translations";

// Keep the conversation token in localStorage so it survives a page reload.
const STORAGE_KEY = "geo-conversation-token";
const POLL_INTERVAL_MS = 5000;

// Storage can throw inside a third-party iframe; then the chat just forgets its conversation.
const savedToken = {
  read(): string | null {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  },
  write(token: string) {
    try {
      window.localStorage.setItem(STORAGE_KEY, token);
    } catch {}
  },
  forget() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
  },
};

type Props = {
  locale: Locale;
  // Set when the visitor opens a conversation from its emailed /k/[token] link.
  initialToken?: string;
};

// The conversation lives on the server; the browser only holds its token.
export function ContactChat({ locale, initialToken }: Props) {
  const t = getTranslations(locale).contactChat;
  const [conversation, setConversation] = useState<ConversationView | null>(
    null,
  );
  // Only a conversation link waits for its thread. The home page shows the form right away
  // (also to crawlers and without JavaScript) and swaps in a saved conversation once loaded.
  const [restoring, setRestoring] = useState(Boolean(initialToken));
  const [notFound, setNotFound] = useState(false);
  const [pendingText, setPendingText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const busy = pendingText !== null;
  const busyRef = useRef(busy);
  useEffect(() => {
    busyRef.current = busy;
  }, [busy]);

  const token = conversation?.token;

  useEffect(() => {
    let cancelled = false;

    async function restore() {
      const tokenToRestore = initialToken ?? savedToken.read();
      if (!tokenToRestore) return { conversation: null, missing: false };
      try {
        return {
          conversation: await fetchConversation(locale, tokenToRestore),
          missing: false,
        };
      } catch (cause) {
        const missing = cause instanceof ApiError && cause.status === 404;
        // A broken link must not wipe a different conversation saved in this browser.
        if (missing && !initialToken) savedToken.forget();
        return { conversation: null, missing };
      }
    }

    restore().then((result) => {
      if (cancelled) return;
      setConversation(result.conversation);
      setNotFound(result.missing && Boolean(initialToken));
      setRestoring(false);
    });

    return () => {
      cancelled = true;
    };
  }, [locale, initialToken]);

  // Poll: the owner may reply long after the visitor has left the page.
  useEffect(() => {
    if (!token) return;

    const timer = setInterval(async () => {
      if (document.hidden || busyRef.current) return;
      try {
        const fresh = await fetchConversation(locale, token);
        // A send started meanwhile; its own response is newer than this poll.
        if (busyRef.current) return;
        // Don't overwrite newer local state with an older server response.
        setConversation((current) =>
          current && fresh.messages.length < current.messages.length
            ? current
            : fresh,
        );
      } catch {
        // A failed poll is harmless; the next tick retries.
      }
    }, POLL_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [locale, token]);

  async function handleFormSubmit(input: NewConversationInput) {
    setError(null);
    setPendingText(input.message.trim());
    try {
      const created = await createConversation(locale, input);
      savedToken.write(created.token);
      setConversation(created);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.notSent);
    } finally {
      setPendingText(null);
    }
  }

  // Returns whether the message was sent, so the thread can give the text back on failure.
  async function handleSend(content: string): Promise<boolean> {
    if (!token) return false;
    setError(null);
    setPendingText(content);
    try {
      setConversation(await sendMessage(locale, token, content));
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.notSent);
      return false;
    } finally {
      setPendingText(null);
    }
  }

  async function copyLink() {
    if (!token) return;
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${conversationPath(locale, token)}`,
      );
    } catch {
      // Clipboard blocked (permissions, an iframe); the link stays in the address bar.
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function startOver() {
    savedToken.forget();
    setConversation(null);
    setError(null);
  }

  if (restoring) {
    return (
      <Card>
        <p className="p-7 text-sm text-muted" aria-live="polite">
          {t.loading}
        </p>
      </Card>
    );
  }

  if (notFound) {
    return (
      <Card>
        <div className="space-y-3 p-7">
          <p className="text-2xl font-extrabold tracking-tight">
            {t.notFoundTitle}
          </p>
          <p className="text-sm text-muted">{t.notFoundText}</p>
          <Link
            href={`${homePath(locale)}#${getTranslations(locale).sections.contact}`}
            className="inline-block text-sm font-bold text-accent underline underline-offset-4"
          >
            {t.toForm}
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      {/* The form only hides while sending, so a rejected submit keeps what the visitor typed. */}
      {!conversation && (
        <div hidden={busy}>
          <ContactForm
            locale={locale}
            onSubmit={handleFormSubmit}
            error={error}
          />
        </div>
      )}
      {(conversation || busy) && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink px-5 py-3 sm:px-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="size-2.5 bg-accent" />
              <p className="text-sm font-bold">
                {t.assistant}{" "}
                <span className="font-normal text-muted">{t.teamSees}</span>
              </p>
            </div>
            {token && (
              <div className="flex items-center gap-3 text-xs text-muted">
                <button
                  type="button"
                  onClick={copyLink}
                  className="underline underline-offset-4 hover:text-accent"
                >
                  {copied ? t.copied : t.copyLink}
                </button>
                {!initialToken && (
                  <button
                    type="button"
                    onClick={startOver}
                    className="underline underline-offset-4 hover:text-accent"
                  >
                    {t.startOver}
                  </button>
                )}
              </div>
            )}
          </div>
          <ChatThread
            locale={locale}
            messages={conversation?.messages ?? []}
            status={conversation?.status ?? "ai"}
            pendingText={pendingText}
            busy={busy}
            error={error}
            onSend={handleSend}
          />
        </>
      )}
    </Card>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden border-2 border-white bg-white text-ink">
      {children}
    </div>
  );
}
