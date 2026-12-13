// POST /api/chat  { agent, messages: [{role, content}] }  → streams one agent's answer (NDJSON).
// Used for one-expert chat, the buyer simulator, war-room experts and the red team.
import { AGENTS, readRequest, cleanMessages, streamAgent, json } from "../lib/claude.mjs";

export default async (req) => {
  const { body, error } = await readRequest(req);
  if (error) return error;
  const { agent } = body;
  if (typeof agent !== "string" || !AGENTS[agent] || agent === "orchestrator") {
    return json(400, { error: "Unknown agent. The orchestrator is used through /api/route and /api/synthesize." });
  }
  const messages = cleanMessages(body.messages);
  if (!messages) return json(400, { error: "messages must be a non-empty list that starts and ends with a user message." });
  return streamAgent({ agent, messages });
};

export const config = { path: "/api/chat" };
