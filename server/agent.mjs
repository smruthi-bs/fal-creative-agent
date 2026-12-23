// Single place where the fal Agent client is created.
// createFalClient() reads FAL_KEY from the environment. This file runs on the
// server only, so the key never reaches the browser.
import { createFalClient } from "@fal-ai/client";

if (!process.env.FAL_KEY) {
  console.error("FAL_KEY is missing. Copy .env.example to .env and add your key.");
  process.exit(1);
}

export const agent = createFalClient().agent;
