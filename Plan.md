# Deep Research Assistant — 3-Phase Implementation Plan

**Learn-by-doing approach. Phase 3 is the core research AI deliverable.**

## Goal

A **research chat UI** with:

- Prompt input + "depth" controls
- Streaming answer area from AI
- "sources" panel (cards with citations)
- Run history
- Deep research capabilities (multi-step, source evaluation, verification)

**Timeline:** 3 phases (Phase 1: 4h, Phase 2: 8h, Phase 3: Core research AI work)

---

## Phase 1: App Skeleton & Static UI (~4 hours)

**Learn:** Next.js routing, React components, Tailwind CSS

### 1.1) Project Setup

- [X] ~~Create Next.js 16 app with TypeScript~~
- [X] ~~Install Tailwind CSS~~
- [X] ~~Create `lib/types.ts`: `Source` and `Run` interfaces~~

### 1.2) Routes & Layout

- [X] ~~`app/layout.tsx` — Global shell (header, nav)~~
- [X] ~~`app/page.tsx` — Research page (container)~~
- [X] ~~`app/loading.tsx` — Loading skeleton~~

### 1.3) Static Components

All with mocked data, no state or API calls yet.

- [X] ~~`components/TopBar.tsx` — App name + status indicator (idle / researching / error)~~
- [X] ~~`components/ResearchInput.tsx` — Textarea + submit button~~
- [X] ~~`components/DepthControls.tsx` — Select/slider: shallow / normal / deep~~
- [X] ~~`components/RunHeader.tsx` — Query, timestamp, status badge~~
- [X] ~~`components/AnswerStream.tsx` — Text display (static, no streaming)~~
- [X] ~~`components/SourcesPanel.tsx` — List of source cards~~
- [X] ~~`components/CitationLink.tsx` — Inline `[1]` references~~
- [ ] Note: Phase 3 may replace string parsing with structured answer blocks (paragraphs/headings + citation spans)

### 1.4) Layout

- [X] ~~`/` page: 2-column layout (left: output, right: sources)~~
- [X] ~~Mock a sample `Run` object and pass to components~~
- [X] ~~All components render with mocked data~~

### Notes (Phase 1 → Phase 3)

- **Run meaning:** one research session (query, timestamp, status, depth, answer, sources)
- **Source meaning:** a citation backing the answer (id, title, url, snippet; optional verified/usedFor)
- **Active source:** the source card visually tied to the current answer context (e.g., last clicked citation, currently selected source in the panel, or most recent source referenced while streaming). This creates a clear cross-link between the answer text and the evidence card.
- **Future refactor:** Phase 3 may replace string parsing with structured answer blocks (paragraphs/headings + citation spans)

**Done when:**

- [X] ~~`npm run dev` runs without errors~~
- [X] ~~`/` shows full, laid-out UI~~
- [X] ~~Zero TypeScript warnings~~
- [X] ~~Responsive on desktop, tablet, mobile~~

---

- .env: created the file with these keys:
  - AZURE_OPENAI_ENDPOINT=https://depi-gp.openai.azure.com/openai/v1
  - AZURE_OPENAI_DEPLOYMENT=gpt-oss-120b
  - AZURE_KEY= 
  
## Phase 2: Streaming API & State Management (~8 hours)

**Learn:** React state, Route Handlers, ReadableStream, Fetch API, async patterns

### 2.1) State Model

- [X] ~~Create `hooks/useResearch.ts` or `context/ResearchContext.tsx`~~
- [X] ~~Define: `{ runs: Run[], activeRunId, inputText, depth, isStreaming, error }`~~
- [X] ~~Actions: create run, update input, set streaming, clear error~~

### 2.2) Form Interactions

- [X] ~~Submit button: Validate input, create new run, set `isStreaming = true`~~
- [X] ~~Cancel button: Set `isStreaming = false`~~
- [X] ~~"New Run" button: Clear input, reset state~~
- [X] ~~Input validation: Show error if empty~~
- [X] ~~Option A (single-run): block new run while streaming + helper message~~

### 2.3) Run History

Note: deferred for single-run learning mode (revisit after streaming)
- [ ] ~~Display list of all runs~~
- [ ] ~~Click run → set as active, display its answer/sources~~
- [ ] ~~Submit creates new run, makes it active~~

### 2.4) Backend API (Mocked)

- [X] ~~Create `app/api/research/route.ts` (real AI route used instead of mock)~~
- [X] ~~Handle `POST /api/research` with `{ query: string, depth: string }`~~
- [X] ~~Return `ReadableStream` with text chunks~~
- [ ] ~~Stream a predefined answer (500–1000 words, word-by-word)~~ (skipped for real AI route)
- [ ] ~~Add delays between chunks (~50ms to simulate processing)~~ (skipped for real AI route)
- [ ] ~~After stream, include mocked sources (3–5 sources as JSON)~~ (skipped for real AI route)
- [X] ~~Error handling: 400 for invalid input, 500 for errors~~
- Note: Using real AI route in Phase 3; mock streaming steps are intentionally skipped.

### 2.5) Client Stream Consumer

- [X] ~~On submit, call `POST /api/research` with `{ query, depth }`~~
- [X] ~~Read response body as text stream~~
- [X] ~~Append chunks to answer text in real-time~~
- [X] ~~Show blinking cursor `▍` while streaming~~
- [ ] After stream ends, display sources (deferred)
- [X] ~~Handle errors gracefully (show message, retry button)~~

### 2.6) Component Updates

**AnswerStream:**

- [X] ~~Accept `answer` + `isStreaming` props (query used for title)~~
- [X] ~~Render text incrementally as chunks arrive~~
- [X] ~~Show/hide cursor based on `isStreaming`~~
- [X] ~~Render citations like `[1]` (styling only)~~

**SourcesPanel:**

- [ ] ~~Display sources after stream ends~~ (deferred)
- [X] ~~Each card: title, URL, snippet~~
- [X] ~~Optional: Highlight source on citation click~~

### 2.7) Cleanup & Cancellation

- [X] ~~Click Cancel → stop fetch, clear streaming state~~
- [X] ~~Abort fetch on unmount~~
- [X] ~~No memory leaks~~

### 2.8) UI Feedback

- [X] ~~Disable submit button while streaming~~
- [X] ~~Show error messages~~
- [X] ~~Status badge: "idle" / "researching" / "error"~~
- [X] ~~Clear form after successful submit~~

### Memory Leak Notes (Phase 2)

- Abort ongoing fetch on unmount so the stream stops when the page changes.
- Cancel should abort the stream and prevent further chunk appends.
- Avoid state updates after abort (guard inside the read loop).
- Clear the AbortController ref once the stream ends.

**Done when:**

- [ ] ~~Type question → submit → run appears in history~~ (deferred: single-run mode)
- [X] ~~Text appears incrementally (streaming visible)~~
- [X] ~~Cursor animates while streaming~~
- [ ] ~~Sources appear after stream~~ (deferred)
- [X] ~~Can cancel mid-stream~~
- [ ] ~~Can switch between multiple runs~~ (deferred: single-run mode)
- [X] ~~No console errors~~

---

## Phase 3: AI Integration & Deep Research (~Main Deliverable)

**Learn:** Vercel AI SDK, Azure AI Foundry, structured research workflows, tool calling

### Deferred Checks (Backend Quality)

- Validate JSON output quality (extracted text, learnings, follow-ups, report coherence)
- Add response summary counts (queries/results/learnings) for quick inspection
- Consider domain filtering (e.g., exclude low-signal sources like videos)
- Deduplicate search results across recursive steps
- Optional: add text streaming mode for UI response

### 3.1) AI Foundation

- [X] ~~Configure Vercel AI SDK with Azure credentials~~
- [X] ~~Set up gpt-oss-120b model endpoint~~
- [X] ~~Replace `/api/research/route.ts` mocked logic with real Vercel AI SDK streaming~~
- [X] ~~Document AI SDK integration pattern (README)~~
- [X] ~~Validate that frontend continues to work unchanged~~

### 3.2) Structured Research Prompts

- [X] ~~Design research system prompt (planner + synthesizer)~~
- [X] ~~Break down queries into research steps~~
- [X] ~~Implement multi-step query planning: decompose question into sub-questions~~
- [X] ~~Orchestrate research: plan → search → extract → synthesize~~

### 3.3) Tool Calling

- [X] ~~Implement web search tool (Tavily)~~
- [X] ~~Implement document fetch tool (Tavily extract)~~
- [X] ~~Implement text extraction tool (Tavily extract)~~
- [X] ~~Implement citation linking tool (backend mapping)~~
- [ ] Track which tool was used for each claim

### 3.4) Source Evaluation & Citation

- [X] ~~Track which source supports which claim~~
- [X] ~~Implement source quality scoring~~
- [X] ~~Verify citations (ensure claim actually appears in source)~~
- [ ] ~~Render citations that link to verified sources~~ (deferred: UI)
- [ ] Handle conflicting sources (model-reported, no automatic verification yet)

### 3.5) Follow-up & Refinement

- [ ] Allow follow-up questions within a research session
- [ ] Refine previous research based on new questions
- [ ] Track research history (what was asked, what was found, next steps)
- [ ] Allow user to ask clarifying questions before finalizing answer

### 3.6) Synthesis & Output

- [X] ~~Synthesize information from multiple sources~~
- [X] ~~Generate structured answer with clear sections~~
- [ ] Include confidence/certainty indicators (if appropriate)
- [ ] Export research results to Markdown with full citations

**"Done" definition for Phase 3 (Company Deliverable):**

- [ ] Submit question → receives researched answer powered by real AI
- [ ] Answer is built from multiple **verified sources**, not model hallucination alone
- [ ] Each claim is traceable to a source (can click citation and see proof)
- [ ] Deep research visible in answer (multi-step planning, source evaluation shown to user)
- [ ] Can ask follow-up questions to refine or go deeper
- [ ] Can export/share complete research results with citations
- [ ] Depth control visibly affects research quality
- [ ] No hallucinated sources or false citations
- [ ] **Ready to deploy and demonstrate to company as a working research assistant**

---

## Design Contract (Stable Across Phases 2 & 3)

This contract ensures **Phase 2 frontend works unchanged with Phase 3 AI backend.**

### Request Payload

```json
{
    "query": "What is machine learning?",
    "depth": "normal"
}
```

**Fields:**

- `query` (string): User's research question
- `depth` ("shallow" | "normal" | "deep"): Research thoroughness

### Response Format

Stream text chunks as plain text:

```
Machine learning is a branch...
of artificial intelligence...
[more chunks...]
```

After stream ends, include sources:

```json
{
    "sources": [
        {
            "id": "1",
            "title": "Machine Learning Overview",
            "url": "https://example.com/ml",
            "snippet": "An introduction to machine learning...",
            "verified": true,
            "usedFor": ["definition", "overview"]
        }
    ]
}
```

**Key principle:** This contract is **final**. It does not change. Only the implementation inside `/api/research` changes (mocked → real AI research).
