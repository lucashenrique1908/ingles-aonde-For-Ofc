export type Provider =
  "stripe" | "bunny" | "resend" | "openai" | "youtube" | "tiktok";
export type ProviderResult<T> =
  | { ok: true; value: T }
  | {
      ok: false;
      code: "unavailable" | "unauthorized" | "invalid_input" | "rate_limited";
      retryable: boolean;
    };
export type ProviderContext = { requestId: string; signal: AbortSignal };
