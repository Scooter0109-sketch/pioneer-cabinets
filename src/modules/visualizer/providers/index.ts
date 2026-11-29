import "server-only";
import { env } from "@/lib/env";
import { DemoProvider } from "./demo";
import { OpenAIImageProvider } from "./openai";
import type { ImageEditProvider } from "./types";

/** Returns the configured provider. Add new providers here (e.g. Replicate, Stability, Gemini). */
export function getProvider(): ImageEditProvider {
  if (env.openaiKey) {
    return new OpenAIImageProvider({
      apiKey: env.openaiKey,
      model: env.openaiModel,
      inputFidelity: env.openaiInputFidelity || undefined,
    });
  }
  return new DemoProvider();
}

export const isDemoMode = () => !env.openaiKey;
