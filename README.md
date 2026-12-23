# Creative Agent

A chat web app where a user describes what they want and an agent built on the
[fal Agent SDK](https://fal.ai/docs/documentation/agent/sdk) creates or edits
images and videos.

## Version 1: shipped

- [x] Prompt box → agent → image or video shown in the thread
- [ ] _(add features as you ship them)_

## Version 2: next, in priority order

1. _Feature_: one line on why it matters to users
2. _Feature_: one line on why it matters to users

## Setup

Requires **Node.js 22.22 or later**.

```powershell
git clone <repo-url>
cd fal-creative-agent
npm install
Copy-Item .env.example .env   # then add your FAL_KEY to .env
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Name      | Required | Description                                          |
|-----------|----------|------------------------------------------------------|
| `FAL_KEY` | Yes      | fal API key created with the **AGENT** permission preset |
| `PORT`    | No       | Server port, defaults to `3000`                      |
| `DEBUG_AGENT` | No   | Set to `1` to log full agent responses to the console |

## How it works

```
Browser (public/)  →  POST /api/generate  →  server/routes/generate.mjs
                                              → agent.run({ input })  (fal Agent, hosted)
                                              ← artifacts[].files[].url
Browser renders image / video
```

The API key stays on the server. The fal Agent picks the model, writes the
prompt, and runs generation.

## Project structure

```
server/
  index.mjs            Express app, static files, routes
  agent.mjs            fal Agent client
  routes/generate.mjs  Prompt → agent → media URLs
public/
  index.html           Chat UI
  app.js               Sends prompts, renders replies and media
  styles.css
WRITEUP.md             One-page write-up
```

## Live link

_Not deployed yet._
