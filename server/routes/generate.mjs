// POST /api/generate  { prompt, conversationId? }
// Sends the prompt to the fal Agent and returns text, media URLs,
// any pending question, and the conversation ID for follow-ups.
import { Router } from "express";
import { agent } from "../agent.mjs";

export const generateRouter = Router();

generateRouter.post("/generate", async (req, res) => {
  const prompt = (req.body?.prompt ?? "").trim();
  if (!prompt) return res.status(400).json({ error: "Please type a request first." });

  try {
    const params = { input: prompt };
    if (req.body.conversationId) params.conversation = req.body.conversationId;

    const r = await agent.run(params);

    // Execution failures come back in the response, not as thrown errors.
    // Log the full response the first few times to confirm field names.
    if (process.env.DEBUG_AGENT) console.log(JSON.stringify(r, null, 2));

    if (r.error) {
      return res.status(502).json({ error: r.error.message ?? String(r.error) });
    }

    const media = (r.artifacts ?? []).flatMap((a) =>
      (a.files ?? []).map((f) => ({ url: f.url, contentType: f.content_type ?? null }))
    );

    res.json({
      status: r.status,
      text: r.output_text ?? "",
      media,
      pendingInputs: r.pending_inputs?.length ? r.pending_inputs : null,
      responseId: r.id ?? null,
      conversationId: r.fal?.conversation_id ?? null,
    });
  } catch (err) {
    // Request-level failures (bad key, network) throw AgentRequestError.
    console.error(err);
    res.status(500).json({ error: "Could not reach the agent. Please try again." });
  }
});
