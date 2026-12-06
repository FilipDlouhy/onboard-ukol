import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";

// The app has no test mode: .env.mock points its service URLs at this server.
const PORT = 4010;
const APP_URL = process.env.MOCK_APP_URL ?? "http://localhost:3000";
const GROUP_ID = "120363000000000000@g.us";
const WEBHOOK_TOKEN = "mock-webhook-token-0000";

type Block = { type: string; text?: string; content?: string };
type ApiMessage = { role: string; content: string | Block[] };

// Czech keywords (discount, reference, deadline, contract, invoice) that make the mock escalate.
const ASK_OWNER_TRIGGER = /slev|referenc|termín|smlouv|faktur/i;

const OWNER_REPLY_PREFIX = "[INTERNÍ] Kolegové odpověděli:";

function fakeModelOutput(body: { messages: ApiMessage[]; tools?: unknown[] }) {
  const messages = body.messages;
  const last = messages.at(-1);

  const toolResult = Array.isArray(last?.content)
    ? last.content.find((block) => block.type === "tool_result")
    : undefined;
  if (toolResult) {
    const failed = toolResult.content?.includes("NEPODAŘILO");
    return textBlock(
      failed
        ? "Omlouvám se, tenhle dotaz teď neumím zodpovědět. Zkuste mi ho prosím napsat později znovu."
        : "Tohle si raději ověřím u kolegů, ať vám neřeknu nic nepřesného. Odpověď vám přijde sem do konverzace.",
    );
  }

  if (last?.role === "system" && typeof last.content === "string" && last.content.includes(OWNER_REPLY_PREFIX)) {
    const instruction = last.content.split(OWNER_REPLY_PREFIX).at(-1)!.split("\n\n")[0].trim();
    return textBlock(`Mám pro vás odpověď od kolegů: ${instruction}`);
  }

  const visitorMessage = messages.findLast((message) => message.role === "user" && typeof message.content === "string");
  const visitorText = (visitorMessage?.content as string | undefined) ?? "";
  const canUseTool = (body.tools?.length ?? 0) > 0;
  if (canUseTool && ASK_OWNER_TRIGGER.test(visitorText)) {
    return {
      stop_reason: "tool_use",
      content: [
        {
          type: "tool_use",
          id: `toolu_${randomUUID()}`,
          name: "ask_owner",
          input: { question: `Návštěvník se ptá: „${visitorText}“ Jak mám odpovědět?` },
        },
      ],
    };
  }
  return textBlock(
    `(napodobenina modelu) Děkuju za zprávu. GEO audit stojí 12 900 Kč a hotový je do 2 týdnů. Psal(a) jste: „${visitorText.slice(0, 120)}“`,
  );
}

function textBlock(text: string) {
  return { stop_reason: "end_turn", content: [{ type: "text", text, citations: null }] };
}

type SentMessage = { id: string; text: string; at: string };
const groupMessages: SentMessage[] = [];

// Posts the owner's reply as the same webhook payload Green API sends for group messages.
async function sendOwnerReply(quotedMessageId: string, text: string) {
  const response = await fetch(`${APP_URL}/api/whatsapp/webhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${WEBHOOK_TOKEN}` },
    body: JSON.stringify({
      typeWebhook: "incomingMessageReceived",
      idMessage: `OWNER${randomUUID()}`,
      timestamp: Math.floor(Date.now() / 1000),
      senderData: { chatId: GROUP_ID, sender: "420700000000@c.us", senderName: "Majitel (mock)" },
      messageData: {
        typeMessage: "quotedMessage",
        extendedTextMessageData: { text, stanzaId: quotedMessageId },
      },
    }),
  });
  return response.status;
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://localhost:${PORT}`);

  if (request.method === "POST" && url.pathname === "/v1/messages") {
    const body = JSON.parse(await readBody(request));
    console.log(`[claude] požadavek (${body.messages.length} zpráv, nástrojů: ${body.tools?.length ?? 0})`);
    return json(response, {
      id: `msg_${randomUUID()}`,
      type: "message",
      role: "assistant",
      model: body.model,
      stop_sequence: null,
      usage: { input_tokens: 0, output_tokens: 0 },
      ...fakeModelOutput(body),
    });
  }

  if (request.method === "POST" && /^\/waInstance\d+\/sendMessage\//.test(url.pathname)) {
    const body = JSON.parse(await readBody(request));
    const message = { id: `BOT${randomUUID()}`, text: body.message, at: new Date().toISOString() };
    groupMessages.push(message);
    console.log(`\n[whatsapp] zpráva do skupiny ${body.chatId}:\n${body.message}\n`);
    return json(response, { idMessage: message.id });
  }

  if (request.method === "POST" && url.pathname === "/reply") {
    const form = new URLSearchParams(await readBody(request));
    try {
      const status = await sendOwnerReply(form.get("id") ?? "", form.get("text") ?? "");
      console.log(`[whatsapp] odpověď majitele odeslána aplikaci → HTTP ${status}`);
      response.writeHead(303, { Location: "/" }).end();
    } catch (error) {
      console.error(`[whatsapp] aplikace na ${APP_URL} neodpovídá:`, error);
      response
        .writeHead(502, { "Content-Type": "text/plain; charset=utf-8" })
        .end(`Aplikace na ${APP_URL} neodpovídá. Běží "npm run dev:mock"? Jinou adresu nastavíte proměnnou MOCK_APP_URL.`);
    }
    return;
  }

  if (request.method === "GET" && url.pathname === "/messages") return json(response, groupMessages);

  if (request.method === "GET" && url.pathname === "/") {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(renderGroupPage());
    return;
  }

  response.writeHead(404).end("Not found");
});

server.listen(PORT, () => {
  console.log(`Napodobenina Claude API + Green API běží na http://localhost:${PORT}`);
  console.log(`„WhatsApp skupina“ majitelů: http://localhost:${PORT}/`);
});

function readBody(request: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = "";
    request.on("data", (chunk) => (data += chunk));
    request.on("end", () => resolve(data));
    request.on("error", reject);
  });
}

function json(response: ServerResponse, body: unknown) {
  response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(body));
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderGroupPage() {
  const items = groupMessages
    .toReversed()
    .map(
      (message) => `
      <article>
        <time>${escapeHtml(message.at)}</time>
        <pre>${escapeHtml(message.text)}</pre>
        <form method="post" action="/reply">
          <input type="hidden" name="id" value="${escapeHtml(message.id)}">
          <input name="text" placeholder="Odpovědět jako majitel…" required>
          <button>Odpovědět</button>
        </form>
      </article>`,
    )
    .join("");

  return `<!doctype html>
<html lang="cs"><meta charset="utf-8"><title>Mock WhatsApp skupina</title>
<style>
  body { font: 15px/1.5 system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; background: #ece5dd; }
  article { background: #fff; border-radius: 10px; padding: 1rem; margin-bottom: 1rem; }
  pre { white-space: pre-wrap; font: inherit; margin: .25rem 0 .75rem; }
  time { color: #777; font-size: 12px; }
  form { display: flex; gap: .5rem; }
  input[name=text] { flex: 1; padding: .5rem; }
</style>
<h1>Skupina majitelů (napodobenina)</h1>
<p>Zprávy, které bot poslal do skupiny. Nejnovější nahoře. <a href="/">Obnovit</a></p>
${items || "<p><em>Zatím žádné zprávy.</em></p>"}
</html>`;
}
