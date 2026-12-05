import { llmsTxt } from "@/lib/llms-txt";

export function GET() {
  return llmsTxt("cs");
}
