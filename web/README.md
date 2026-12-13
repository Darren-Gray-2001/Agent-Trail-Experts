# Agentrail War Room (web app)

A React app for talking to the Agentrail expert team, with three modes:

- **Experts** — chat with any one agent; a profile panel shows its model, voice, skills and knowledge files.
- **War Room** — ask the whole team. Marisol (orchestrator) picks 2–5 experts, they answer in parallel, risky decisions go to Bram (red team), and Marisol streams one combined answer.
- **Buyer Simulator** — pitch to Dana (VP Engineering), Ken (CISO) or Pat (Procurement); get their scorecard (`/feedback`) or coaching from Marcus (enterprise sales).

At build time `scripts/build-team.mjs` reads `../.claude/agents`, `../.claude/skills`, `../knowledge` and `../docs`. Prompts and documents go only into the server bundle; the browser gets names, roles and models. Every Claude API call runs in a Netlify Function, so the API key never reaches the browser.

| Endpoint | What it does |
|---|---|
| `POST /api/chat` | Streams one agent's answer (experts, buyers, red team) |
| `POST /api/route` | Orchestrator picks experts and writes briefs (structured output) |
| `POST /api/synthesize` | Orchestrator streams the combined answer |

## Deploy on Netlify
1. Push this repository to GitHub.
2. app.netlify.com → **Add new project → Import an existing project → GitHub** → pick the repository.
3. Leave build settings as they are (the root `netlify.toml` sets base `web`, command `npm run build`, publish `dist`, functions `netlify/functions`).
4. **Environment variables → Add**: `ANTHROPIC_API_KEY` = your key from platform.claude.com → API keys (tick *Contains secret values*).
   Optional: `APP_PASSWORD` (visitors must enter it), `MODEL_OPUS` / `MODEL_SONNET` / `MODEL_HAIKU` to change model IDs.
5. **Deploy**. Each push to main redeploys, so new knowledge files reach the experts automatically.

## Run locally
```bash
cd web
npm install
npm test            # builds and runs offline checks of the functions (no API calls)
npx netlify dev     # runs the app and functions together; needs ANTHROPIC_API_KEY in your environment
```
`npm run dev` alone starts only the front end; the API calls then return "The API isn't available here."

## Cost
Opus agents run at medium effort, Sonnet/Haiku at low effort. The research pack is cached across calls. A War Room question makes 4–7 model calls; a chat message makes one.
