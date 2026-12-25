// Browser side: the OpenRouter key stays on the server, in app/api/chat/route.js.
async function ask(messages, mode) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, mode }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "COSMOS-AI request failed");
  }

  return data.reply;
}

export function sendToCosmosAI(messages) {
  return ask(messages, "full");
}

export function sendQuickMessage(messages) {
  return ask(messages, "quick");
}
