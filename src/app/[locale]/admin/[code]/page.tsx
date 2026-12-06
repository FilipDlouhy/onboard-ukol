import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findConversationByCode, listMessages } from "@/lib/conversations";
import type { Message } from "@/lib/db/schema";
import { conversationPath } from "@/lib/i18n";
import { BUDGET_LABELS, SERVICE_LABELS } from "@/lib/types";
import {
  formatDateTime,
  LocaleBadge,
  requireAdmin,
  ROLE_LABELS,
  StatusBadge,
} from "../shared";

// Same code as in the WhatsApp notification, so a conversation can be found by it.
export default function ConversationDetailPage({
  params,
}: PageProps<"/[locale]/admin/[code]">) {
  return (
    <Suspense fallback={<p className="text-muted">Načítám konverzaci…</p>}>
      <ConversationDetail params={params} />
    </Suspense>
  );
}

async function ConversationDetail({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  await requireAdmin();
  const { code } = await params;

  const conversation = await findConversationByCode(code);
  if (!conversation) notFound();
  const messages = await listMessages(conversation.id);

  return (
    <div className="max-w-3xl">
      <Link
        href="/admin"
        className="text-sm font-bold text-accent underline underline-offset-4"
      >
        ← Všechny konverzace
      </Link>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight">
        #{conversation.code} · {conversation.name}
        <LocaleBadge locale={conversation.locale} />
      </h1>
      <div className="mt-3">
        <StatusBadge status={conversation.status} />
      </div>

      <dl className="mt-6 grid gap-x-6 gap-y-2 border-y-2 border-ink py-4 text-[15px] sm:grid-cols-[8rem_1fr]">
        <Detail label="E-mail">
          <a
            href={`mailto:${conversation.email}`}
            className="underline underline-offset-4"
          >
            {conversation.email}
          </a>
        </Detail>
        <Detail label="Web">{conversation.website ?? "–"}</Detail>
        <Detail label="Zájem">
          {conversation.service ? SERVICE_LABELS[conversation.service] : "–"}
        </Detail>
        <Detail label="Rozpočet">
          {conversation.budget ? BUDGET_LABELS[conversation.budget] : "–"}
        </Detail>
        <Detail label="Začátek">
          {formatDateTime(conversation.createdAt)}
        </Detail>
      </dl>

      <p className="mt-4 text-sm text-muted">
        Návštěvník vidí jen své zprávy a odpovědi asistenta:{" "}
        <Link
          href={conversationPath("cs", conversation.token)}
          className="underline underline-offset-4"
        >
          otevřít jeho pohled
        </Link>
        .
      </p>

      <ol className="mt-8 space-y-4">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
      </ol>
    </div>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <dt className="font-bold">{label}</dt>
      <dd className="text-ink-soft">{children}</dd>
    </>
  );
}

// Internal team messages get a blue bar so they are not mistaken for chat messages.
function MessageItem({ message }: { message: Message }) {
  const internal =
    message.role === "owner_question" || message.role === "owner_reply";
  const style = internal
    ? "border-l-4 border-accent bg-accent-soft"
    : message.role === "user"
      ? "border-2 border-line bg-white"
      : "bg-surface";

  return (
    <li className={`px-5 py-4 ${style}`}>
      <p className="text-sm">
        <span className="font-bold">{ROLE_LABELS[message.role]}</span>
        <span className="text-muted">
          {" "}
          · {formatDateTime(message.createdAt)}
        </span>
      </p>
      <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed">
        {message.content}
      </p>
    </li>
  );
}
