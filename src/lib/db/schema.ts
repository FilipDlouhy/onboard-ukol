import {
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { LOCALES } from "@/lib/i18n";
import {
  BUDGET_CHOICES,
  SERVICE_CHOICES,
  type GeoCheckResult,
} from "@/lib/types";

export const CONVERSATION_STATUSES = ["ai", "waiting_owner"] as const;

// owner_question and owner_reply are internal; toConversationView never sends them to the visitor.
export const MESSAGE_ROLES = [
  "user",
  "assistant",
  "owner_question",
  "owner_reply",
] as const;

const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const conversations = pgTable(
  "conversations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    // Whoever knows this token can open the conversation, so it must stay secret.
    token: text("token").notNull().unique(),
    code: text("code").notNull().unique(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    website: text("website"),
    service: text("service", { enum: SERVICE_CHOICES }),
    budget: text("budget", { enum: BUDGET_CHOICES }),
    status: text("status", { enum: CONVERSATION_STATUSES })
      .notNull()
      .default("ai"),
    // Language version the visitor wrote from; replies, emails and links follow it.
    locale: text("locale", { enum: LOCALES }).notNull().default("cs"),
    ipHash: text("ip_hash").notNull(),
    createdAt: createdAt(),
  },
  (table) => [
    index("conversations_ip_created_idx").on(table.ipHash, table.createdAt),
  ],
);

export const messages = pgTable(
  "messages",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    conversationId: uuid("conversation_id")
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    role: text("role", { enum: MESSAGE_ROLES }).notNull(),
    content: text("content").notNull(),
    createdAt: createdAt(),
  },
  (table) => [
    index("messages_conversation_idx").on(table.conversationId, table.id),
  ],
);

// WhatsApp replies carry the original message id, which maps them to a conversation.
export const ownerNotifications = pgTable("owner_notifications", {
  waMessageId: text("wa_message_id").primaryKey(),
  conversationId: uuid("conversation_id")
    .notNull()
    .references(() => conversations.id, { onDelete: "cascade" }),
  createdAt: createdAt(),
});

export const webhookEvents = pgTable("webhook_events", {
  id: text("id").primaryKey(),
  createdAt: createdAt(),
});

export const geoChecks = pgTable(
  "geo_checks",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    host: text("host").notNull(),
    ipHash: text("ip_hash").notNull(),
    // Null for a failed check; it still counts toward the per-IP limit.
    result: jsonb("result").$type<GeoCheckResult>(),
    createdAt: createdAt(),
  },
  (table) => [
    index("geo_checks_host_idx").on(table.host, table.id),
    index("geo_checks_ip_created_idx").on(table.ipHash, table.createdAt),
  ],
);

export type Conversation = typeof conversations.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type MessageRole = (typeof MESSAGE_ROLES)[number];
export type ConversationStatus = (typeof CONVERSATION_STATUSES)[number];
