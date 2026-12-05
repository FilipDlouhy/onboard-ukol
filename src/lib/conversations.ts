import { randomBytes, randomInt } from "node:crypto";
import {
  and,
  asc,
  count,
  desc,
  eq,
  gt,
  isNotNull,
  max,
  sql,
} from "drizzle-orm";
import { db } from "./db/client";
import {
  conversations,
  geoChecks,
  messages,
  ownerNotifications,
  webhookEvents,
  type Conversation,
  type ConversationStatus,
  type Message,
  type MessageRole,
} from "./db/schema";
import type { Locale } from "./i18n";
import type { ConversationView, GeoCheckResult } from "./types";

// No look-alike characters (0/O, 1/I/L), so codes can be read aloud and copied.
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE_LENGTH = 5;

function generateCode(): string {
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  }
  return code;
}

export const CODE_PATTERN = new RegExp(
  `#([${CODE_ALPHABET}]{${CODE_LENGTH}})\\b`,
  "i",
);

type NewConversation = Pick<
  Conversation,
  "name" | "email" | "website" | "service" | "budget" | "ipHash" | "locale"
>;

export async function createConversation(
  input: NewConversation,
): Promise<Conversation> {
  const [row] = await db()
    .insert(conversations)
    .values({
      ...input,
      // 24 random bytes (192 bits), so the token cannot be guessed.
      token: randomBytes(24).toString("base64url"),
      code: generateCode(),
    })
    .returning();
  return row;
}

export async function findConversationByToken(
  token: string,
): Promise<Conversation | undefined> {
  // Tokens are base64url; anything else (a NUL byte would even crash Postgres) cannot exist.
  if (!/^[\w-]{1,64}$/.test(token)) return undefined;
  return db().query.conversations.findFirst({
    where: eq(conversations.token, token),
  });
}

export async function findConversationById(
  id: string,
): Promise<Conversation | undefined> {
  return db().query.conversations.findFirst({
    where: eq(conversations.id, id),
  });
}

export async function findConversationByCode(
  code: string,
): Promise<Conversation | undefined> {
  return db().query.conversations.findFirst({
    where: eq(conversations.code, code.toUpperCase()),
  });
}

export async function setConversationStatus(
  id: string,
  status: ConversationStatus,
) {
  await db()
    .update(conversations)
    .set({ status })
    .where(eq(conversations.id, id));
}

export async function addMessage(
  conversationId: string,
  role: MessageRole,
  content: string,
): Promise<Message> {
  const [row] = await db()
    .insert(messages)
    .values({ conversationId, role, content })
    .returning();
  return row;
}

export async function listMessages(conversationId: string): Promise<Message[]> {
  return db()
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(asc(messages.id));
}

export async function countConversationsFromIp(
  ipHash: string,
  sinceMinutes: number,
): Promise<number> {
  const [row] = await db()
    .select({ value: count() })
    .from(conversations)
    .where(
      and(
        eq(conversations.ipHash, ipHash),
        gt(
          conversations.createdAt,
          sql`now() - make_interval(mins => ${sinceMinutes})`,
        ),
      ),
    );
  return row.value;
}

// Counted by the IP that started the conversation, since messages do not store one.
export async function countVisitorMessagesFromIp(
  ipHash: string,
  sinceMinutes: number,
): Promise<number> {
  const [row] = await db()
    .select({ value: count() })
    .from(messages)
    .innerJoin(conversations, eq(conversations.id, messages.conversationId))
    .where(
      and(
        eq(conversations.ipHash, ipHash),
        eq(messages.role, "user"),
        gt(
          messages.createdAt,
          sql`now() - make_interval(mins => ${sinceMinutes})`,
        ),
      ),
    );
  return row.value;
}

// Runs `work` only if no other request is answering in the same conversation right now;
// otherwise returns undefined. The lock is released when the transaction ends.
export async function withConversationLock<T>(
  conversationId: string,
  work: () => Promise<T>,
): Promise<T | undefined> {
  return db().transaction(async (tx) => {
    const { rows } = await tx.execute<{ locked: boolean }>(
      sql`select pg_try_advisory_xact_lock(hashtext(${conversationId})) as locked`,
    );
    return rows[0].locked ? work() : undefined;
  });
}

// Parallel requests could all pass the limit checks before any of them inserts, so new
// conversations are checked and created one at a time. The lock ends with the transaction.
export async function withNewConversationLock<T>(
  work: () => Promise<T>,
): Promise<T> {
  return db().transaction(async (tx) => {
    await tx.execute(
      sql`select pg_advisory_xact_lock(hashtext('new-conversation'))`,
    );
    return work();
  });
}

export async function countConversationsSince(
  sinceMinutes: number,
): Promise<number> {
  const [row] = await db()
    .select({ value: count() })
    .from(conversations)
    .where(
      gt(
        conversations.createdAt,
        sql`now() - make_interval(mins => ${sinceMinutes})`,
      ),
    );
  return row.value;
}

export async function recordOwnerNotification(
  waMessageId: string,
  conversationId: string,
) {
  await db()
    .insert(ownerNotifications)
    .values({ waMessageId, conversationId })
    .onConflictDoNothing();
}

export async function findConversationByNotification(
  waMessageId: string,
): Promise<Conversation | undefined> {
  const [row] = await db()
    .select({ conversation: conversations })
    .from(ownerNotifications)
    .innerJoin(
      conversations,
      eq(conversations.id, ownerNotifications.conversationId),
    )
    .where(eq(ownerNotifications.waMessageId, waMessageId));
  return row?.conversation;
}

// The gateway resends webhooks until it gets a 200, so the same event can arrive twice.
export async function claimWebhookEvent(id: string): Promise<boolean> {
  const inserted = await db()
    .insert(webhookEvents)
    .values({ id })
    .onConflictDoNothing()
    .returning({ id: webhookEvents.id });
  return inserted.length > 0;
}

export async function saveGeoCheck(
  host: string,
  ipHash: string,
  result: GeoCheckResult | null,
) {
  await db().insert(geoChecks).values({ host, ipHash, result });
}

// Without a locale any language will do (the agent reads both); results without one are Czech.
export async function findRecentGeoCheck(
  host: string,
  sinceMinutes: number,
  locale?: Locale,
): Promise<GeoCheckResult | undefined> {
  const [row] = await db()
    .select({ result: geoChecks.result })
    .from(geoChecks)
    .where(
      and(
        eq(geoChecks.host, host),
        isNotNull(geoChecks.result),
        gt(
          geoChecks.createdAt,
          sql`now() - make_interval(mins => ${sinceMinutes})`,
        ),
        locale
          ? sql`coalesce(${geoChecks.result}->>'locale', 'cs') = ${locale}`
          : undefined,
      ),
    )
    .orderBy(desc(geoChecks.id))
    .limit(1);
  return row?.result ?? undefined;
}

export async function countGeoChecksFromIp(
  ipHash: string,
  sinceMinutes: number,
): Promise<number> {
  const [row] = await db()
    .select({ value: count() })
    .from(geoChecks)
    .where(
      and(
        eq(geoChecks.ipHash, ipHash),
        gt(
          geoChecks.createdAt,
          sql`now() - make_interval(mins => ${sinceMinutes})`,
        ),
      ),
    );
  return row.value;
}

export type ConversationSummary = {
  conversation: Conversation;
  messageCount: number;
  lastMessageAt: Date | null;
};

// Counts and last activity come from one GROUP BY query, not a lookup per conversation.
export async function listConversationSummaries(
  limit = 200,
): Promise<ConversationSummary[]> {
  const lastMessageAt = max(messages.createdAt);
  return db()
    .select({
      conversation: conversations,
      messageCount: count(messages.id),
      lastMessageAt,
    })
    .from(conversations)
    .leftJoin(messages, eq(messages.conversationId, conversations.id))
    .groupBy(conversations.id)
    .orderBy(desc(lastMessageAt))
    .limit(limit);
}

// Internal owner messages are filtered out here so they never reach the browser.
export function toConversationView(
  conversation: Conversation,
  all: Message[],
): ConversationView {
  return {
    token: conversation.token,
    status: conversation.status,
    visitorName: conversation.name,
    messages: all
      .filter(
        (message) => message.role === "user" || message.role === "assistant",
      )
      .map((message) => ({
        id: String(message.id),
        role: message.role as "user" | "assistant",
        content: message.content,
        createdAt: message.createdAt.toISOString(),
      })),
  };
}
