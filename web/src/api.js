// Browser-side calls to the Netlify Functions. The Anthropic API key never touches this code.
const PASSWORD_KEY = "agentrail-app-password";

export const getPassword = () => {
  try { return sessionStorage.getItem(PASSWORD_KEY) || ""; } catch { return ""; }
};
export const setPassword = (v) => {
  try { sessionStorage.setItem(PASSWORD_KEY, v); } catch { /* storage unavailable */ }
};

export class ApiError extends Error {
  constructor(message, code) { super(message); this.code = code; }
}

async function post(path, body, signal) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json", "x-app-password": getPassword() },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) {
    let data = {};
    try { data = await res.json(); } catch { /* not JSON, e.g. a platform timeout page */ }
    if (res.status === 404) throw new ApiError("The API isn't available here. Run the app with `netlify dev` or deploy it to Netlify.");
    throw new ApiError(data.error || `Request failed (${res.status}).`, data.code);
  }
  return res;
}

export const postJson = async (path, body, signal) => (await post(path, body, signal)).json();

// Read a newline-delimited JSON stream, calling onText for each chunk of text.
export async function stream(path, body, onText, signal) {
  const res = await post(path, body, signal);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  let done = null;
  for (;;) {
    const { value, done: end } = await reader.read();
    if (end) break;
    buf += decoder.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line) continue;
      const ev = JSON.parse(line);
      if (ev.type === "text") onText(ev.text);
      else if (ev.type === "error") throw new ApiError(ev.message);
      else if (ev.type === "done") done = ev;
    }
  }
  if (!done) throw new ApiError("The answer was cut off before it finished (the server may have hit its time limit). Try asking for a shorter answer.");
  return done;
}
