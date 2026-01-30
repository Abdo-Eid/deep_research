import { streamText } from "ai";
import { createAzure } from "@ai-sdk/azure";
import { z } from "zod";

const depthSchema = z.enum(["shallow", "normal", "deep"]);

// Validate request body (and force non-empty query + required depth)
const bodySchema = z.object({
  query: z.string().trim().min(1, "Query is required."),
  depth: depthSchema,
});

// Read env once, fail fast on boot (no mystery runtime crashes)
const resourceName = process.env.AZURE_RESOURCE_NAME ?? "depi-gp";
const apiKey = process.env.AZURE_KEY;
const deployment = process.env.AZURE_OPENAI_DEPLOYMENT!;

if (!apiKey || !deployment) {
  throw new Error("Missing Azure configuration: AZURE_KEY or AZURE_OPENAI_DEPLOYMENT");
}

// Create provider once (don’t recreate per request)
const azure = createAzure({
  resourceName,
  apiKey,
  // Optional: apiVersion, headers, fetch, useDeploymentBasedUrls
});


export async function GET() {
  return Response.json({
    usage: "POST { query: string, depth: 'shallow' | 'normal' | 'deep' }",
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
  const timeout = setTimeout(() => controller.abort(), 60_000); // 60s

  // If the client disconnects, abort upstream work too
  req.signal.addEventListener("abort", () => controller.abort(), { once: true });

  const startedAt = Date.now();
  console.info("[research] request", {
    queryLength: parsed.data.query.length,
    depth: parsed.data.depth,
  });

  try {
    const result = streamText({
      model: azure.chat(deployment), // chat-completions path, /chat instead of /completions
      system: "You are a research assistant. Provide a concise answer.",
      prompt: parsed.data.query,
      abortSignal: controller.signal,
      // Optional tuning:
      // temperature: 0.7,
      // maxTokens: 1000,
    });

    // Return streaming response (AI SDK sets reasonable headers)
    const response = result.toTextStreamResponse();
    response.headers.set("x-query-length", String(parsed.data.query.length));
    response.headers.set("x-depth", parsed.data.depth);
    response.headers.set("x-elapsed-ms", String(Date.now() - startedAt));
    return response;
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
