// Server-side helpers for the Netlify Functions. Never bundled into the browser.
import Anthropic from "@anthropic-ai/sdk";
import crypto from "node:crypto";
import team from "./generated/team-server.json" with { type: "json" };

export const AGENTS = team.agents;
const RESEARCH = `# Agentrail research pack (docs/, December 2026)\n\n${team.research}`;
export const BUYERS = Object.keys(AGENTS).filter((n) => n.startsWith("buyer-"));

// Agent files say opus / sonnet / haiku. Override the IDs with env vars if needed.
const MODEL_IDS = {
  opus: process.env.MODEL_OPUS || "claude-opus-5-5",
  sonnet: process.env.MODEL_SONNET || "claude-sonnet-5-5",
  haiku: process.env.MODEL_HAIKU || "claude-haiku-5-5",
};
// Effort sets thinking depth and speed: judgment work on Opus at medium, chat-speed answers elsewhere at low.
const EFFORT = {
  opus: process.env.EFFORT_OPUS || "medium",
  sonnet: process.env.EFFORT_SONNET || "low",
  haiku: process.env.EFFORT_HAIKU || "low",
};
// Server-side refusal fallbacks exist for Opus 5.5 and Sonnet 5.5, not Haiku.
const HAS_FALLBACK = new Set(["opus", "sonnet"]);

export function modelFor(agent) {
  const tier = AGENTS[agent]?.model || "sonnet";
  return { tier, id: MODEL_IDS[tier] || tier, effort: EFFORT[tier] || "medium" };
}

let client;
const api = () => (client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }));

// Research pack first (identical for every agent, so it is cached across agents on the same model),
// then the agent's own prompt, skills and knowledge folder.
function systemFor(agent, extra = "") {
  return [
    { type: "text", text: RESEARCH, cache_control: { type: "ephemeral" } },
    { type: "text", text: AGENTS[agent].system + extra, cache_control: { type: "ephemeral" } },
  ];
}

export function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

// Shared request checks: POST only, key configured, optional password, JSON body.
export async function readRequest(req) {
  if (req.method !== "POST") return { error: json(405, { error: "Use POST." }) };
  if (!process.env.ANTHROPIC_API_KEY) {
    return { error: json(500, { error: "ANTHROPIC_API_KEY is not set. In Netlify: Project configuration → Environment variables, add it, then redeploy." }) };
  }
  const password = process.env.APP_PASSWORD;
  if (password) {
    const hash = (s) => crypto.createHash("sha256").update(s).digest();
    if (!crypto.timingSafeEqual(hash(req.headers.get("x-app-password") || ""), hash(password))) {
      return { error: json(401, { error: "Password required.", code: "password_required" }) };
    }
  }
  try {
    return { body: await req.json() };
  } catch {
    return { error: json(400, { error: "Request body must be JSON." }) };
  }
}

// Accept only a clean user/assistant transcript that starts and ends with the user.
export function cleanMessages(messages, { max = 40, chars = 60_000 } = {}) {
  if (!Array.isArray(messages) || !messages.length || messages.length > max) return null;
  const out = [];
  for (const m of messages) {
    if (!m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string") return null;
    const content = m.content.trim().slice(0, chars);
    if (content) out.push({ role: m.role, content });
  }
  if (!out.length || out[0].role !== "user" || out.at(-1).role !== "user") return null;
  return out;
}

function errorMessage(err) {
  if (err instanceof Anthropic.AuthenticationError) return "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY in Netlify.";
  if (err instanceof Anthropic.PermissionDeniedError) return "This API key can't use that model.";
  if (err instanceof Anthropic.NotFoundError) return "Model not found. Check the MODEL_* environment variables.";
  if (err instanceof Anthropic.RateLimitError) return "Rate limited by the Anthropic API. Wait a moment and try again.";
  if (err instanceof Anthropic.BadRequestError) return `The API rejected the request: ${err.message}`;
  if (err instanceof Anthropic.APIError) return `Anthropic API error ${err.status ?? ""}: ${err.message}`;
  return `Server error: ${err?.message || err}`;
}

// Stream one agent's answer to the browser as newline-delimited JSON events:
//   {"type":"text","text":"..."} ... {"type":"done",...}   or   {"type":"error","message":"..."}
export function streamAgent({ agent, messages, extraSystem = "", maxTokens = 8000 }) {
  const m = modelFor(agent);
  const params = { model: m.id, max_tokens: maxTokens, system: systemFor(agent, extraSystem), messages, output_config: { effort: m.effort } };
  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (o) => controller.enqueue(enc.encode(JSON.stringify(o) + "\n"));
      try {
        const stream = HAS_FALLBACK.has(m.tier)
          ? api().beta.messages.stream({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
          : api().messages.stream(params);
        for await (const ev of stream) {
          if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") send({ type: "text", text: ev.delta.text });
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send({ type: "error", message: "The model declined to answer this request." });
        else send({ type: "done", stop_reason: final.stop_reason, model: final.model });
      } catch (err) {
        send({ type: "error", message: errorMessage(err) });
      } finally {
        controller.close();
      }
    },
  });
  return new Response(body, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" } });
}

// One structured (JSON) answer, validated against a schema.
export async function parseAgent({ agent, messages, extraSystem, format, maxTokens = 4000 }) {
  const m = modelFor(agent);
  try {
    const res = await api().messages.parse({
      model: m.id,
      max_tokens: maxTokens,
      system: systemFor(agent, extraSystem),
      messages,
      output_config: { effort: "low", format },
    });
    if (res.stop_reason === "refusal") return { error: "The model declined this request." };
    if (!res.parsed_output) return { error: "Couldn't read the routing plan. Try rephrasing." };
    return { data: res.parsed_output };
  } catch (err) {
    return { error: errorMessage(err) };
  }
}
