// Offline checks for the Netlify Functions: request validation and wiring (no API calls are made).
import assert from "node:assert/strict";

const req = (body, headers = {}) => new Request("http://x/api", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
const chat = (await import("../netlify/functions/chat.mjs")).default;
const route = (await import("../netlify/functions/route.mjs")).default;
const synth = (await import("../netlify/functions/synthesize.mjs")).default;
const lib = await import("../netlify/lib/claude.mjs");

delete process.env.ANTHROPIC_API_KEY;
assert.equal((await chat(req({ agent: "pricing-strategist", messages: [{ role: "user", content: "hi" }] }))).status, 500, "missing key → 500");

process.env.ANTHROPIC_API_KEY = "test-key-not-real";
assert.equal((await chat(new Request("http://x", { method: "GET" }))).status, 405);
assert.equal((await chat(req({ agent: "nobody", messages: [{ role: "user", content: "hi" }] }))).status, 400, "unknown agent");
assert.equal((await chat(req({ agent: "orchestrator", messages: [{ role: "user", content: "hi" }] }))).status, 400, "orchestrator only via route/synthesize");
assert.equal((await chat(req({ agent: "pricing-strategist", messages: [{ role: "assistant", content: "hi" }] }))).status, 400, "must start with user");
assert.equal((await route(req({ question: "" }))).status, 400);
assert.equal((await synth(req({ question: "q", findings: [] }))).status, 400);

process.env.APP_PASSWORD = "secret";
assert.equal((await chat(req({ agent: "pricing-strategist", messages: [{ role: "user", content: "hi" }] }))).status, 401, "password enforced");
delete process.env.APP_PASSWORD;

assert.equal(Object.keys(lib.AGENTS).length, 26);
assert.deepEqual(lib.BUYERS.sort(), ["buyer-ciso", "buyer-procurement", "buyer-vp-engineering"]);
assert.equal(lib.modelFor("orchestrator").id, "claude-opus-5-5");
assert.equal(lib.modelFor("talent-advisor").id, "claude-sonnet-5-5");
assert.equal(lib.modelFor("buyer-procurement").id, "claude-haiku-5-5");
for (const [name, a] of Object.entries(lib.AGENTS)) {
  assert.ok(a.system.includes(`knowledge/${name}/`), `${name} prompt includes its knowledge folder`);
  assert.ok(a.system.includes("Running in the Agentrail War Room"), `${name} prompt has the web note`);
}
assert.ok(lib.AGENTS["enterprise-sales-lead"].system.includes("Brightwell"), "knowledge documents are embedded");
console.log("All function checks passed.");
