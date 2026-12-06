import { config } from "dotenv";

config({ path: [".env.local", ".env"], quiet: true });

const [command, argument] = process.argv.slice(2);

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`V .env.local chybí ${name}.`);
  return value;
}

// Green API puts the token in the path: {apiUrl}/waInstance{id}/{method}/{token}.
async function greenApi(method: string, options: { query?: string; body?: unknown } = {}) {
  const url = `${required("GREEN_API_URL")}/waInstance${required("GREEN_API_INSTANCE_ID")}/${method}/${required("GREEN_API_TOKEN")}${options.query ?? ""}`;
  const response = await fetch(url, {
    method: options.body ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (!response.ok) throw new Error(`Green API (${method}) vrátilo ${response.status}: ${await response.text()}`);
  return response.json();
}

async function main() {
  switch (command) {
    case "status": {
      const { stateInstance } = await greenApi("getStateInstance");
      console.log(`Stav instance: ${stateInstance}`);
      if (stateInstance !== "authorized") {
        console.log("Instance není přihlášená. V konzoli Green API naskenujte QR kód telefonem.");
      }
      return;
    }

    case "groups": {
      const groups: { id: string; name: string }[] = await greenApi("getContacts", { query: "?group=true" });
      if (groups.length === 0) return console.log("Účet není v žádné skupině.");
      for (const group of groups) console.log(`${group.id}   ${group.name}`);
      console.log("\nID skupiny majitelů vložte do .env.local jako WHATSAPP_GROUP_ID.");
      return;
    }

    case "webhook": {
      if (!argument?.startsWith("https://")) {
        throw new Error("Zadejte veřejnou adresu webu, např.: npm run whatsapp webhook https://muj-web.vercel.app");
      }
      const webhookUrl = `${argument.replace(/\/$/, "")}/api/whatsapp/webhook`;
      await greenApi("setSettings", {
        body: {
          webhookUrl,
          webhookUrlToken: required("WHATSAPP_WEBHOOK_TOKEN"),
          // Human messages only, including ones the account owner types on their phone.
          incomingWebhook: "yes",
          outgoingMessageWebhook: "yes",
          outgoingAPIMessageWebhook: "no",
          outgoingWebhook: "no",
          stateWebhook: "no",
        },
      });
      console.log(`Webhook nastaven na ${webhookUrl}`);
      console.log("Změna se projeví do několika minut (instance se restartuje).");
      return;
    }

    case "test": {
      const { idMessage } = await greenApi("sendMessage", {
        body: { chatId: required("WHATSAPP_GROUP_ID"), message: "Zkušební zpráva: napojení bota na skupinu funguje ✅" },
      });
      console.log(`Odesláno (idMessage: ${idMessage}).`);
      return;
    }

    default:
      console.log("Použití: npm run whatsapp <status | groups | webhook <adresa> | test>");
      process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
