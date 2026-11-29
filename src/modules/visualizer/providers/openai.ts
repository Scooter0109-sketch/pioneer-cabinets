import "server-only";
import { ProviderError, type EditRequest, type EditResult, type ImageEditProvider } from "./types";

type Options = { apiKey: string; model: string; inputFidelity?: string };

/** OpenAI GPT Image edits (POST /v1/images/edits). Server-side only. */
export class OpenAIImageProvider implements ImageEditProvider {
  readonly id = "openai";
  readonly isDemo = false;
  readonly model: string;
  constructor(private readonly opts: Options) {
    this.model = opts.model;
  }

  private size(w?: number | null, h?: number | null) {
    if (!w || !h) return "auto";
    const r = w / h;
    if (r > 1.2) return "1536x1024";
    if (r < 0.83) return "1024x1536";
    return "1024x1024";
  }

  async edit(req: EditRequest): Promise<EditResult> {
    const ext = req.mime === "image/png" ? "png" : req.mime === "image/webp" ? "webp" : "jpg";
    const form = new FormData();
    form.append("model", this.model);
    form.append("image", new Blob([req.image as unknown as BlobPart], { type: req.mime }), `kitchen.${ext}`);
    form.append("prompt", req.prompt);
    form.append("n", "1");
    form.append("size", this.size(req.width, req.height));
    form.append("quality", req.quality);
    form.append("output_format", "jpeg");
    if (this.opts.inputFidelity) form.append("input_fidelity", this.opts.inputFidelity);

    let res: Response;
    try {
      res = await fetch("https://api.openai.com/v1/images/edits", {
        method: "POST",
        headers: { Authorization: `Bearer ${this.opts.apiKey}` },
        body: form,
        signal: req.signal,
      });
    } catch (err) {
      const aborted = (err as Error)?.name === "TimeoutError" || (err as Error)?.name === "AbortError";
      throw new ProviderError(`OpenAI request failed: ${String(err)}`, aborted ? "The design took too long to generate. Please try again." : "We couldn't reach the image service. Please try again.");
    }

    const body = (await res.json().catch(() => ({}))) as {
      data?: { b64_json?: string }[];
      usage?: Record<string, unknown>;
      error?: { message?: string; code?: string; type?: string };
    };

    if (!res.ok) {
      const code = body.error?.code || body.error?.type || String(res.status);
      const msg = body.error?.message || res.statusText;
      if (code === "moderation_blocked" || /safety|moderation/i.test(msg)) {
        throw new ProviderError(`OpenAI moderation: ${msg}`, "This photo or description couldn't be processed. Please try a different kitchen photo or adjust your notes.", false);
      }
      if (res.status === 429) throw new ProviderError(`OpenAI rate limit: ${msg}`, "Our design studio is busy right now. Please try again in a minute.");
      if (res.status === 401 || res.status === 403) throw new ProviderError(`OpenAI auth: ${msg}`, "The visualizer is temporarily unavailable. Please try again later.", false);
      throw new ProviderError(`OpenAI ${res.status} ${code}: ${msg}`, "Something went wrong while generating your design. Please try again.");
    }

    const b64 = body.data?.[0]?.b64_json;
    if (!b64) throw new ProviderError("OpenAI returned no image", "No image was returned. Please try again.");
    return { image: new Uint8Array(Buffer.from(b64, "base64")), mime: "image/jpeg", usage: body.usage ?? null };
  }
}
