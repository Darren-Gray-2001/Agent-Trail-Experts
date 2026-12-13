// POST /api/synthesize  { question, findings: [{agent, answer}], review? }  → Marisol's combined answer (NDJSON).
import { AGENTS, readRequest, streamAgent, json } from "../lib/claude.mjs";

const SYNTH = `

## Web app: synthesis step
The experts have already answered; their memos are in the user message. Don't call anyone. Combine them into one answer using your output format. Credit each expert by first name. If a red-team review is included, address each of its points. Keep it under about 600 words.`;

export default async (req) => {
  const { body, error } = await readRequest(req);
  if (error) return error;
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 20_000) : "";
  const findings = Array.isArray(body.findings) ? body.findings.filter((f) => AGENTS[f?.agent] && typeof f.answer === "string").slice(0, 6) : [];
  if (!question || !findings.length) return json(400, { error: "question and findings are required." });

  const parts = findings.map((f) => `<memo agent="${f.agent}" name="${AGENTS[f.agent].persona}">\n${f.answer.slice(0, 15_000)}\n</memo>`);
  if (typeof body.review === "string" && body.review.trim()) parts.push(`<red_team_review name="${AGENTS["red-team-reviewer"].persona}">\n${body.review.slice(0, 15_000)}\n</red_team_review>`);
  const content = `Question from the consultant:\n${question}\n\nExpert memos:\n\n${parts.join("\n\n")}`;
  return streamAgent({ agent: "orchestrator", extraSystem: SYNTH, messages: [{ role: "user", content }], maxTokens: 10000 });
};

export const config = { path: "/api/synthesize" };
