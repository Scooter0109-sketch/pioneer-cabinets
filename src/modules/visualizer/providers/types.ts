/** Modular provider interface — swap OpenAI for any image-editing API. */
export type EditRequest = {
  image: Uint8Array;
  mime: string;
  width?: number | null;
  height?: number | null;
  prompt: string;
  quality: "low" | "medium" | "high";
  signal?: AbortSignal;
};

export type EditResult = {
  image: Uint8Array;
  mime: string;
  usage?: Record<string, unknown> | null;
};

export interface ImageEditProvider {
  readonly id: string;
  readonly model: string;
  /** True for the demonstration provider (no AI rendering is performed). */
  readonly isDemo: boolean;
  edit(req: EditRequest): Promise<EditResult>;
}

export class ProviderError extends Error {
  constructor(message: string, public readonly userMessage: string, public readonly retryable = true) {
    super(message);
  }
}
