// Server-only AI calls. Gemini Interactions API (aistudio.google.com/docs, read 2026-11-29); demo replies when no key is set.
import "server-only";
import { FAMILIES, PRODUCTS } from "./products";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

export type Context = { product: string; concern: string; week: number; typicalWeeks: number };
export type Image = { data: string; mimeType: string }; // base64, no data: prefix

export type Comparison = { change: "lighter_or_smoother" | "about_the_same" | "unclear" | "looks_worse"; summary: string; encouragement: string };
export type Answer = { answer: string; seeDoctor: boolean };

const SAFETY = `You are a supportive skincare progress companion inside a Be Bodywise concept app. You are not a doctor.
Never diagnose. Never promise results. Use plain, warm, short sentences (max 3). If anything sounds like an allergic reaction,
blistering, bleeding, spreading rash, swelling, or severe or lasting burning, tell them to stop the product and see a doctor.`;

// Words that always force "see a doctor", whatever the model says.
const RED_FLAGS = /\b(blister|bleed|swell|swollen|hives|spreading|severe|pus|open wound|can'?t breathe)\w*/i;

export const aiEnabled = () => Boolean(process.env.GEMINI_API_KEY);

// The free tier answers 429 or 503 when Google is busy; those usually clear within seconds.
const BUSY = new Set([429, 500, 503]);

async function call<T>(input: unknown[], schema: object, system: string): Promise<T> {
  let res = await send(input, schema, system);
  for (const wait of [1000, 2500]) {
    if (!BUSY.has(res.status)) break;
    await new Promise((r) => setTimeout(r, wait));
    res = await send(input, schema, system);
  }
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const json = await res.json();
  const text: string | undefined = json.output_text ?? json.steps?.at(-1)?.content?.[0]?.text;
  if (!text) throw new Error("Gemini reply had no text");
  return JSON.parse(text) as T;
}

function send(input: unknown[], schema: object, system: string) {
  return fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY!, "Api-Revision": "2026-05-20" },
    body: JSON.stringify({
      model: MODEL,
      system_instruction: system,
      input,
      response_format: { type: "text", mime_type: "application/json", schema },
    }),
  });
}

export async function compare(day1: Image, latest: Image, ctx: Context): Promise<Comparison> {
  if (!aiEnabled()) return demoCompare(ctx);
  return call<Comparison>(
    [
      { type: "text", text: `Product: ${ctx.product} for ${ctx.concern}. Week ${ctx.week} of a typical ${ctx.typicalWeeks}-week timeline. Image 1 is day 1, image 2 is today. Describe only visible change in tone or texture. If either image does not clearly show skin, or lighting or angle differs too much to judge, answer "unclear" and suggest how to retake.` },
      { type: "image", data: day1.data, mime_type: day1.mimeType },
      { type: "image", data: latest.data, mime_type: latest.mimeType },
    ],
    {
      type: "object",
      properties: {
        change: { type: "string", enum: ["lighter_or_smoother", "about_the_same", "unclear", "looks_worse"] },
        summary: { type: "string" },
        encouragement: { type: "string" },
      },
      required: ["change", "summary", "encouragement"],
    },
    SAFETY,
  );
}

export async function ask(question: string, ctx: Context): Promise<Answer> {
  if (RED_FLAGS.test(question)) {
    return { answer: "That can be a sign of a reaction. Stop using the product, rinse the area with water, and see a doctor.", seeDoctor: true };
  }
  const prod = PRODUCTS.find((x) => x.name === ctx.product);
  const p = prod && FAMILIES.find((f) => f.id === prod.family);
  const guide = p
    ? `How to use: ${p.use}\nTimeline:\n${p.phases.map((ph) => `Weeks ${ph.from}-${ph.to}: ${ph.expect}${ph.normal ? ` Normal: ${ph.normal}` : ""}`).join("\n")}\nSee a doctor if: ${p.worry}`
    : "";
  const fallback = (why: string): Answer => {
    const ph = p?.phases.find((x) => ctx.week >= x.from && ctx.week <= x.to) ?? p?.phases.at(-1);
    const said = ph ? ` For week ${ctx.week}, your timeline says: ${ph.expect}${ph.normal ? ` Normal at this stage: ${ph.normal}` : ""}` : "";
    return { answer: `${why}${said}`, seeDoctor: false };
  };
  if (!aiEnabled()) return fallback("Here is what your product guide says.");
  return call<Answer>(
    [{ type: "text", text: `Product: ${ctx.product} for ${ctx.concern}, week ${ctx.week} of a typical ${ctx.typicalWeeks}.\n${guide}\nAnswer using this guide where it applies. Set seeDoctor to true only if the question describes a "see a doctor" sign.\nQuestion: ${question}` }],
    { type: "object", properties: { answer: { type: "string" }, seeDoctor: { type: "boolean" } }, required: ["answer", "seeDoctor"] },
    SAFETY,
  ).catch((e) => {
    console.error(e);
    return fallback("The AI is busy right now, so here is your product guide instead.");
  });
}

function demoCompare(ctx: Context): Comparison {
  return {
    change: "lighter_or_smoother",
    summary: "The skin in today's photo looks slightly more even than on day 1, especially near the centre.",
    encouragement: `Week ${ctx.week} of about ${ctx.typicalWeeks}: small, steady change is exactly what this stage looks like. (Demo reply)`,
  };
}
