import Link from "next/link";
import { Suspense } from "react";
import { listConversationSummaries } from "@/lib/conversations";
import { BUDGET_LABELS, SERVICE_LABELS } from "@/lib/types";
import {
  formatDateTime,
  LocaleBadge,
  requireAdmin,
  StatusBadge,
} from "./shared";

export default function AdminPage() {
  return (
    <>
      <h1 className="text-4xl font-extrabold tracking-tight">Konverzace</h1>
      {/* Reads per request (auth is in the headers), so it needs Suspense. */}
      <Suspense fallback={<p className="mt-8 text-muted">Načítám…</p>}>
        <ConversationTable />
      </Suspense>
    </>
  );
}

async function ConversationTable() {
  await requireAdmin();
  const rows = await listConversationSummaries();
  const waiting = rows.filter(
    (row) => row.conversation.status === "waiting_owner",
  ).length;

  if (rows.length === 0) {
    return <p className="mt-8 text-muted">Zatím tu není žádná konverzace.</p>;
  }

  return (
    <>
      {/* One count label avoids the Czech plural forms of "conversation". */}
      <p className="mt-3 text-ink-soft">
        Celkem: <strong className="text-ink">{rows.length}</strong> · Čeká na
        odpověď týmu:{" "}
        <strong className={waiting > 0 ? "text-accent" : "text-ink"}>
          {waiting}
        </strong>
      </p>

      <div className="mt-8 overflow-x-auto border-2 border-ink">
        <table className="w-full min-w-[46rem] text-left text-[15px]">
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className="px-4 py-3">
                Kód
              </th>
              <th scope="col" className="px-4 py-3">
                Návštěvník
              </th>
              <th scope="col" className="px-4 py-3">
                Zájem a rozpočet
              </th>
              <th scope="col" className="px-4 py-3">
                Stav
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Zpráv
              </th>
              <th scope="col" className="px-4 py-3">
                Poslední zpráva
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ conversation, messageCount, lastMessageAt }) => (
              <tr
                key={conversation.id}
                className="border-t border-line align-top"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/${conversation.code}`}
                    className="font-bold text-accent underline underline-offset-4"
                  >
                    #{conversation.code}
                  </Link>
                  <LocaleBadge locale={conversation.locale} />
                </td>
                <td className="px-4 py-3">
                  <span className="font-bold">{conversation.name}</span>
                  <span className="block text-sm text-muted">
                    {conversation.email}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-ink-soft">
                  {conversation.service
                    ? SERVICE_LABELS[conversation.service]
                    : "–"}
                  {conversation.budget && (
                    <span className="block">
                      {BUDGET_LABELS[conversation.budget]}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={conversation.status} />
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {messageCount}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums">
                  {lastMessageAt ? formatDateTime(lastMessageAt) : "–"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
