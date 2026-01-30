# Deep Research Assistant (Next.js 16 + Vercel AI SDK + Azure AI)
![app image](screen.png)

## Overview

This is a **research-driven web application**, not a chatbot.
Built incrementally with **Next.js 16 (App Router)**, it focuses on **structured research workflows**:
breaking down questions, retrieving and evaluating sources, extracting information,
and synthesizing answers with **traceable citations and auditable reasoning**.

The project is built in **3 phases**:

- **Phase 1** (~4h): Next.js UI foundation (static components)
- **Phase 2** (~8h): State management + mocked streaming API
- **Phase 3** (Main): AI integration + deep research capabilities (Vercel AI SDK, source verification, tool calling)

Phase 3 is the **core deliverable for the company task**.
It replaces the mocked backend with real research intelligence—no UI changes needed.
Each phase is learning-by-doing, leaving the app in a working, testable state.

## Philosophy

This project treats **research as a process, not a one-shot response**.

The architecture prioritizes:

- **clarity** over cleverness
- **streaming** over blocking operations
- **sources** over confidence scores
- **iteration** over perfect first answers
- **transparency** over hidden reasoning

The result should feel more like a **research assistant that shows its work**
than a chatbot that guesses.


## How It Works

Rough steps (backend research flow):

- Take input (`query`, `depth`).
- Generate search queries (breadth is fixed to 2 for now).
- Map through each query and search the web for a relevant result (Tavily search).
- Analyze each result to produce learnings and follow-up questions.
- If depth > 0, follow up with new queries (recursive).
- Extract page content for relevant URLs (Tavily extract) to enrich learnings.

Depth mapping:

- shallow → 1
- normal → 2
- deep → 3

Example (Electric Cars, depth = 2, breadth = 2):

```
Level 0 (Initial Query): "Electric Cars"
│
├── Level 1 (depth = 1):
│   ├── Sub-query 1: "Tesla Model 3 specifications"
│   └── Sub-query 2: "Electric car charging infrastructure"
│
└── Level 2 (depth = 2):
    ├── From Sub-query 1:
    │   ├── "Model 3 range capacity"
    │   └── "Model 3 pricing"
    │
    └── From Sub-query 2:
        ├── "Fast charging stations in US"
        └── "Home charging installation"
```


## Getting Started

First, run the development server:

```bash
npm run dev
# or
bun --bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## AI SDK Integration (Phase 3)

This project uses the Vercel AI SDK with Azure OpenAI in `app/api/research/route.ts`.

Required `.env` values:

```
AZURE_RESOURCE_NAME=depi-gp
AZURE_OPENAI_DEPLOYMENT=gpt-oss-120b
AZURE_KEY=your_azure_key_here
TAVILY_API_KEY=your_tavily_key_here
```

Request body (stable contract):

```json
{ "query": "What is machine learning?", "depth": "normal" }
```

Streaming endpoint:

- `POST /api/research` → streams plain text chunks
- Use `Accept: application/json` for structured output (answer, claims, conflicts, sources)


## Core Goals

1. **Phase 1:** Learn Next.js fundamentals by building a research UI
2. **Phase 2:** Learn state management + streaming by connecting to a mocked API
3. **Phase 3:** Build real research intelligence with Vercel AI SDK, tool calling, source verification, citation traceability
4. **Stable API contract** — UI doesn't change when backend evolves (Phase 2 → Phase 3)
5. **Production-ready deliverable** — Each phase works; Phase 3 is ready to deploy and demonstrate

## Tech Stack

### Frontend

- **Next.js 16** (App Router, server and client components)
- **React** (interactive UI, form handling)
- **Tailwind CSS** (styling)
- **Fetch API + ReadableStreams** (streaming responses)

### Backend (Phases 2–3)

- **Next.js Route Handlers** (`app/api/` directory)
- **Phase 2:** Node.js ReadableStream with mocked data
- **Phase 3:** Vercel AI SDK with real inference

### AI & Research Tools (Phase 3)

- **Vercel AI SDK** (streaming + tool calling)
- **Azure AI Foundry** (gpt-oss-120b deployment)
- **Web search, document fetch, text extraction, citation tools**
- **Source evaluation & verification** (no hallucinated sources)

## Project Structure

This project is built in **exactly 3 phases** (~16 hours over 2 days).

**For detailed, actionable checklists:** See [Plan.md](./Plan.md)

**High-level overview:**

- **Phase 1** (~4h): Static UI with mocked data — Learn Next.js
- **Phase 2** (~8h): State management + mocked streaming API — Learn React + async patterns
- **Phase 3** (Main): AI integration + deep research — Learn Vercel AI SDK, tool calling, source verification

Each phase is self-contained and production-testable.
**Phase 3 is the core company deliverable.** It includes:

- Multi-step research orchestration
- Tool calling (web search, document fetch, extraction)
- Source verification (no hallucinated citations)
- Citation traceability (each claim linked to a source)
- Follow-up refinement and depth controls

## Non-Goals (For Phases 1–3)

- Fine-tuning models
- Real-time collaboration
- Autonomous agents
- Full academic citation formatting (APA/MLA)
- Complex vector databases

These can be added in future phases without disrupting the foundation.

- Export to Markdown/PDF
- Resume previous research sessions

These phases will be planned after Phase 3 is complete.

## Non-Goals (For Phases 1–3)

- Fine-tuning models
- Real-time collaboration
- Autonomous agents
- Full academic citation formatting (APA/MLA)
- Complex vector databases

These can be added in future phases without disrupting the foundation.
