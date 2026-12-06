import { spawn } from "node:child_process";

// Vars from .env.mock are set before Next starts, so they override .env.local.
process.loadEnvFile(".env.mock");

const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev"], { stdio: "inherit" });
next.on("exit", (code) => process.exit(code ?? 0));
