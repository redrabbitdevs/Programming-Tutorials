import { fail, type Result } from "./result.ts";

export interface Limits {
  timeoutMs: number;
  signal?: AbortSignal | undefined;
}

export async function send(
  url: URL,
  init: RequestInit,
  { timeoutMs, signal }: Limits,
): Promise<Result<unknown>> {
  const signals = [AbortSignal.timeout(timeoutMs)];
  if (signal) signals.push(signal);
  try {
    const options = { ...init, signal: AbortSignal.any(signals) };
    const response = await fetch(url, options);
    const text = await response.text();
    if (!response.ok) {
      return fail({ kind: "http", status: response.status });
    }
    try {
      return { ok: true, value: JSON.parse(text) };
    } catch {
      return fail({ kind: "shape" });
    }
  } catch (error) {
    if (signal?.aborted) return fail({ kind: "aborted" });
    if (error instanceof Error && error.name === "TimeoutError") {
      return fail({ kind: "timeout" });
    }
    return fail({ kind: "network", message: String(error) });
  }
}
