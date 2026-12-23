import express from "express";
import { fileURLToPath } from "node:url";
import { generateRouter } from "./routes/generate.mjs";

const app = express();
const publicDir = fileURLToPath(new URL("../public", import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(publicDir));
app.use("/api", generateRouter);

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Running at http://localhost:${port}`));
