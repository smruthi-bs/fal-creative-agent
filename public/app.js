const thread = document.getElementById("thread");
const form = document.getElementById("composer");
const promptBox = document.getElementById("prompt");
const sendBtn = document.getElementById("send");

let conversationId = null;

function addMessage(role, text) {
  const el = document.createElement("div");
  el.className = `msg ${role}`;
  el.textContent = text;
  thread.appendChild(el);
  thread.scrollTop = thread.scrollHeight;
  return el;
}

function addMedia(parent, { url, contentType }) {
  const isVideo = (contentType ?? "").startsWith("video") || /\.(mp4|webm|mov)(\?|$)/i.test(url);
  const el = document.createElement(isVideo ? "video" : "img");
  el.src = url;
  if (isVideo) el.controls = true;
  else el.alt = "Generated result";
  parent.appendChild(el);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const prompt = promptBox.value.trim();
  if (!prompt) return;

  addMessage("user", prompt);
  promptBox.value = "";
  sendBtn.disabled = true;
  const reply = addMessage("agent pending", "Working on it…");

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, conversationId }),
    });
    const data = await res.json();

    reply.classList.remove("pending");
    if (!res.ok) {
      reply.classList.add("error");
      reply.textContent = data.error ?? "Something went wrong.";
      return;
    }

    conversationId = data.conversationId ?? conversationId;
    reply.textContent = data.text || (data.media.length ? "" : "No output returned.");

    if (data.pendingInputs) {
      const q = document.createElement("p");
      q.className = "question";
      q.textContent = "The agent has a question. Reply below to continue.";
      reply.appendChild(q);
    }
    data.media.forEach((m) => addMedia(reply, m));
  } catch {
    reply.classList.remove("pending");
    reply.classList.add("error");
    reply.textContent = "Network error. Is the server running?";
  } finally {
    sendBtn.disabled = false;
    promptBox.focus();
  }
});

promptBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    form.requestSubmit();
  }
});
