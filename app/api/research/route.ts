import { generateText, Output } from "ai";
import { createAzure } from "@ai-sdk/azure";
import { tavily } from "@tavily/core";
import { z } from "zod";

export const runtime = "nodejs";

const depthSchema = z.enum(["shallow", "normal", "deep"]);

const bodySchema = z.object({
  query: z.string().trim().min(1, "Query is required."),
  depth: depthSchema,
});

const resourceName = process.env.AZURE_RESOURCE_NAME ?? "depi-gp";
const apiKey = process.env.AZURE_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;
const tavilyApiKey = process.env.TAVILY_API_KEY;

if (!apiKey || !deployment) {
  throw new Error(
    "Missing Azure configuration: AZURE_KEY or AZURE_OPENAI_DEPLOYMENT"
  );
}

const deploymentName = deployment;

if (!tavilyApiKey) {
  throw new Error("Missing Tavily configuration: TAVILY_API_KEY");
}

const azure = createAzure({
  resourceName,
  apiKey,
});

const tavilyClient = tavily({ apiKey: tavilyApiKey });

type SearchResult = {
  title: string;
  url: string;
  content: string;
  extracted?: string;
};

type Learning = {
  learning: string;
  followUpQuestions: string[];
};

type Research = {
  query: string | null;
  queries: string[];
  searchResults: SearchResult[];
  learnings: Learning[];
  completedQueries: string[];
};

const queryListSchema = z.object({
  queries: z.array(z.string()).min(1).max(5),
});

const evaluationSchema = z.enum(["relevant", "irrelevant"]);

const learningSchema = z.object({
  learning: z.string(),
  followUpQuestions: z.array(z.string()).default([]),
});

const reportSchema = z.object({
  reportMarkdown: z.string(),
});

function depthToLevels(depth: z.infer<typeof depthSchema>) {
  return depth === "shallow" ? 1 : depth === "normal" ? 2 : 3;
}

async function generateSearchQueries(
  query: string,
  breadth: number,
  signal: AbortSignal
) {
  const result = await generateText({
    model: azure.chat(deploymentName),
    prompt: `Generate ${breadth} focused search queries for: ${query}`,
    output: Output.object({ schema: queryListSchema }),
    abortSignal: signal,
  });

  return result.output.queries.slice(0, breadth);
}

async function searchWeb(
  query: string,
  depth: z.infer<typeof depthSchema>,
  signal: AbortSignal
) {
  if (signal.aborted) {
    return [];
  }

  const searchDepth = depth === "shallow" ? "basic" : "advanced";
  const response = await tavilyClient.search(query, {
    searchDepth,
    maxResults: 1,
  });

  const items = Array.isArray((response as { results?: unknown }).results)
    ? (response as { results: Array<{ title?: string; url?: string; content?: string }> }).results
    : [];

  return items
    .filter((item) => item.url)
    .map((item) => ({
      title: item.title ?? "Untitled source",
      url: item.url ?? "",
      content: item.content ?? "",
    }));
}

async function extractPage(url: string, signal: AbortSignal) {
  if (signal.aborted) {
    return "";
  }
  const response = await tavilyClient.extract([url]);
  const items = Array.isArray((response as { results?: unknown }).results)
    ? (response as { results: Array<{ url?: string; content?: string; raw_content?: string }> }).results
    : [];

  const entry = items.find((item) => item.url === url);
  return entry?.content ?? entry?.raw_content ?? "";
}

async function evaluateResult(
  query: string,
  result: SearchResult,
  existingUrls: string[],
  signal: AbortSignal
) {
  const evaluation = await generateText({
    model: azure.chat(deploymentName),
    prompt: `Evaluate if this result helps answer: ${query}. Mark irrelevant if the URL already exists.\n\n<result>\n${JSON.stringify(
      result
    )}\n</result>\n\n<existing_urls>\n${JSON.stringify(
      existingUrls
    )}\n</existing_urls>`,
    output: Output.object({ schema: z.object({ decision: evaluationSchema }) }),
    abortSignal: signal,
  });

  return evaluation.output.decision;
}

async function generateLearnings(
  query: string,
  result: SearchResult,
  signal: AbortSignal
) {
  const learning = await generateText({
    model: azure.chat(deploymentName),
    prompt: `The user is researching "${query}". The following search result is relevant. Generate one learning and follow-up questions.\n\n<search_result>\n${JSON.stringify(
      result
    )}\n</search_result>`,
    output: Output.object({ schema: learningSchema }),
    abortSignal: signal,
  });

  return learning.output;
}

async function deepResearch(
  prompt: string,
  depth: number,
  breadth: number,
  accumulated: Research,
  depthLabel: z.infer<typeof depthSchema>,
  signal: AbortSignal
) {
  if (signal.aborted) {
    return accumulated;
  }

  if (!accumulated.query) {
    accumulated.query = prompt;
  }

  if (depth === 0) {
    return accumulated;
  }

  const queries = await generateSearchQueries(prompt, breadth, signal);
  accumulated.queries.push(...queries);

  for (const query of queries) {
    if (signal.aborted) {
      break;
    }
    console.info("[research] searching", { query, depth, breadth });
    const results = await searchWeb(query, depthLabel, signal);
    for (const result of results) {
      if (signal.aborted) {
        break;
      }

      const decision = await evaluateResult(
        query,
        result,
        accumulated.searchResults.map((item) => item.url),
        signal
      );

      console.info("[research] evaluate", {
        url: result.url,
        decision,
      });

      if (decision === "irrelevant") {
        continue;
      }

      const extracted = await extractPage(result.url, signal);
      const enrichedResult = { ...result, extracted };
      accumulated.searchResults.push(enrichedResult);

      const learning = await generateLearnings(query, enrichedResult, signal);
      accumulated.learnings.push(learning);
      accumulated.completedQueries.push(query);

      console.info("[research] learning", {
        query,
        followUps: learning.followUpQuestions.length,
      });

      const newQuery = `Overall research goal: ${prompt}\nPrevious queries: ${accumulated.completedQueries.join(", ")}\nFollow-up questions: ${learning.followUpQuestions.join(
        ", "
      )}`;

      await deepResearch(
        newQuery,
        depth - 1,
        Math.ceil(breadth / 2),
        accumulated,
        depthLabel,
        signal
      );
    }
  }

  return accumulated;
}

async function generateReport(research: Research, signal: AbortSignal) {
  const result = await generateText({
    model: azure.chat(deploymentName),
    prompt:
      "Generate a markdown research report based on the following data:\n" +
      JSON.stringify(research, null, 2),
    output: Output.object({ schema: reportSchema }),
    abortSignal: signal,
  });

  return result.output.reportMarkdown;
}


export async function GET() {
  return Response.json({
    usage: "POST { query: string, depth: 'shallow' | 'normal' | 'deep' }",
    accept: "JSON only: returns research + report markdown.",
  });
}

export async function POST(req: Request) {
  // Reject huge bodies early (simple DoS protection)
  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (contentLength > 50_000) {
    return new Response("Request too large.", { status: 413 });
  }

  // Parse JSON cleanly
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return new Response("Invalid JSON body.", { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return new Response(parsed.error.issues[0]?.message ?? "Bad request.", { status: 400 });
  }

  // Support client abort + add a server timeout
  const controller = new AbortController();
  const abortSignal = controller.signal;
  const timeout = setTimeout(() => controller.abort(), 120_000); // 120s

  // If the client disconnects, abort upstream work too
  req.signal.addEventListener("abort", () => controller.abort(), { once: true });

  const startedAt = Date.now();
  const depthLevel = depthToLevels(parsed.data.depth);
  const breadth = 2;

  console.info("[research] request", {
    queryLength: parsed.data.query.length,
    depth: parsed.data.depth,
    depthLevel,
    breadth,
  });

  try {
    const accumulated: Research = {
      query: null,
      queries: [],
      searchResults: [],
      learnings: [],
      completedQueries: [],
    };

    const research = await deepResearch(
      parsed.data.query,
      depthLevel,
      breadth,
      accumulated,
      parsed.data.depth,
      controller.signal
    );

    const reportMarkdown = await generateReport(research, controller.signal);

    return Response.json({
      query: parsed.data.query,
      depth: parsed.data.depth,
      depthLevel,
      breadth,
      research,
      reportMarkdown,
      elapsedMs: Date.now() - startedAt,
    });
  } catch (err) {
    // 9) Distinguish abort from real server errors
    if (controller.signal.aborted) {
      return new Response("Request cancelled.", { status: 499 }); // nginx-style "client closed request"
    }
    const message = err instanceof Error ? err.message : "Server error";
    return new Response(message, { status: 500 });
  } finally {
    clearTimeout(timeout);
  }
}
