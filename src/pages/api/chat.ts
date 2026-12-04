import type { APIRoute } from "astro";
import { reply, systemPrompt } from "../../lib/assistant";
import { rateLimit } from "../../lib/forms";

export const prerender = false;

type Msg = { role: "user" | "assistant"; content: string };

const API_KEY = import.meta.env.GEMINI_API_KEY ?? process.env.GEMINI_API_KEY;
const MODEL = import.meta.env.GEMINI_MODEL ?? process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
const SYSTEM = systemPrompt();

function parse(body: unknown): Msg[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw)) return null;
  const msgs = raw
    .filter((m): m is Msg => !!m && ["user", "assistant"].includes((m as Msg).role) && typeof (m as Msg).content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

const headers = { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" };

/** Llama a Gemini en streaming (SSE) y reenvía solo el texto al navegador. */
async function geminiStream(messages: Msg[]): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": API_KEY! },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { maxOutputTokens: 800, temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(30_000),
    }
  );
  if (!res.ok || !res.body) throw new Error(`Gemini ${res.status}: ${await res.text().catch(() => "")}`);

  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const reader = res.body.getReader();
  const fallback = reply(messages[messages.length - 1].content);
  let buf = "";
  let sent = false;

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          if (!sent) controller.enqueue(enc.encode(fallback));
          controller.close();
          return;
        }
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const data = JSON.parse(line.slice(5));
            const text = (data?.candidates?.[0]?.content?.parts ?? [])
              .map((p: { text?: string; thought?: boolean }) => (p.thought ? "" : p.text ?? ""))
              .join("");
            if (text) {
              sent = true;
              controller.enqueue(enc.encode(text));
            }
          } catch {
            /* fragmento incompleto: se ignora */
          }
        }
      } catch (err) {
        console.error("[chat] stream", err);
        if (!sent) controller.enqueue(enc.encode(fallback));
        controller.close();
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!rateLimit(`chat:${clientAddress}`, 20, 60_000))
    return new Response("Demasiadas solicitudes, intenta en un minuto.", { status: 429 });

  const messages = parse(await request.json().catch(() => null));
  if (!messages) return new Response("Solicitud inválida", { status: 400 });
  const last = messages[messages.length - 1].content;

  if (!API_KEY) return new Response(reply(last), { headers });
  try {
    return new Response(await geminiStream(messages), { headers });
  } catch (err) {
    console.error("[chat]", err);
    return new Response(reply(last), { headers });
  }
};
