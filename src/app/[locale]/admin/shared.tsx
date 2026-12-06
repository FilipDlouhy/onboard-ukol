import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isAdminAuthorized } from "@/lib/admin-auth";
import type { ConversationStatus, MessageRole } from "@/lib/db/schema";

// Second password check next to the data, in case the proxy ever misses a page.
export async function requireAdmin() {
  const authorization = (await headers()).get("authorization");
  if (!isAdminAuthorized(authorization)) notFound();
}

const STATUS_LABELS: Record<ConversationStatus, string> = {
  ai: "Odpovídá asistent",
  waiting_owner: "Čeká na tým",
};

export function StatusBadge({ status }: { status: ConversationStatus }) {
  const color =
    status === "waiting_owner" ? "bg-accent text-white" : "bg-surface text-ink";
  return (
    <span className={`inline-block px-2 py-0.5 text-sm font-bold ${color}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

// Marks conversations from the English page; the team answers them in English.
export function LocaleBadge({ locale }: { locale: string }) {
  if (locale !== "en") return null;
  return (
    <span className="ml-2 inline-block bg-ink px-1.5 py-0.5 text-xs font-bold text-white">
      EN
    </span>
  );
}

export const ROLE_LABELS: Record<MessageRole, string> = {
  user: "Návštěvník",
  assistant: "Asistent",
  owner_question: "Asistent se ptá týmu · interní",
  owner_reply: "Tým odpověděl · interní",
};

// Pinned to Prague time, because the server may run in UTC.
export function formatDateTime(date: Date): string {
  return date.toLocaleString("cs-CZ", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Prague",
  });
}
