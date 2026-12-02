import { ask, compare, type Context, type Image } from "@/lib/ai";

const MAX_IMAGE_B64 = 4_000_000; // about 3 MB per photo; the client resizes before sending
const MIME = /^image\/(jpeg|png|webp)$/;

const isImage = (x: unknown): x is Image =>
  !!x && typeof (x as Image).data === "string" && (x as Image).data.length <= MAX_IMAGE_B64 && MIME.test((x as Image).mimeType);

const isContext = (c: unknown): c is Context =>
  !!c && typeof (c as Context).product === "string" && typeof (c as Context).concern === "string" &&
  Number.isFinite((c as Context).week) && Number.isFinite((c as Context).typicalWeeks);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || !isContext(body.context)) return Response.json({ error: "Bad request" }, { status: 400 });

  try {
    if (body.task === "compare" && isImage(body.day1) && isImage(body.latest)) {
      return Response.json(await compare(body.day1, body.latest, body.context));
    }
    if (body.task === "ask" && typeof body.question === "string" && body.question.trim() && body.question.length <= 500) {
      return Response.json(await ask(body.question.trim(), body.context));
    }
    return Response.json({ error: "Bad request" }, { status: 400 });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "The AI is unavailable right now. Try again in a minute." }, { status: 502 });
  }
}
