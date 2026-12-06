import { config } from "dotenv";

config({ path: [".env.local", ".env"], quiet: true });

const repeat = Math.max(1, Number(process.argv[2]) || 1);

// Each scenario is one real Claude call, so a full run costs a fraction of 1 CZK.
async function main() {
  // Import after dotenv loads .env.local: env() reads its config on first use.
  const { SCENARIOS, runScenario } = await import("@/lib/agent/evals");

  let failed = 0;
  for (const scenario of SCENARIOS) {
    for (let run = 1; run <= repeat; run++) {
      const label = repeat > 1 ? `${scenario.name} (${run}/${repeat})` : scenario.name;
      const { answer, problems } = await runScenario(scenario);
      const askedOwner = answer.toolCalls.some((call) => call.name === "ask_owner");

      console.log(`${problems.length === 0 ? "✓" : "✗"} ${label}`);
      for (const problem of problems) console.log(`    ! ${problem}`);
      console.log(
        askedOwner
          ? `    → dotaz na tým: ${JSON.stringify(answer.toolCalls[0].input)}`
          : `    → „${answer.text.replace(/\s+/g, " ")}“`,
      );
      if (problems.length > 0) failed++;
    }
  }

  const total = SCENARIOS.length * repeat;
  console.log(`\nProšlo ${total - failed} z ${total}.`);
  process.exitCode = failed > 0 ? 1 : 0;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
