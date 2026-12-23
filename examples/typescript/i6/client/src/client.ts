import { setTimeout as sleep } from "node:timers/promises";
import { fail, type ApiError, type Result } from "./result.ts";
import { send } from "./send.ts";
import type { Guard } from "./user.ts";

export interface ClientOptions {
  baseUrl: string;
  retries?: number;
  timeoutMs?: number;
  wait?: (ms: number, signal?: AbortSignal) => Promise<unknown>;
}

function retryable(error: ApiError): boolean {
  if (error.kind === "http") return error.status >= 500;
  return error.kind === "network" || error.kind === "timeout";
}

const realWait = (ms: number, signal?: AbortSignal) =>
  sleep(ms, undefined, signal ? { signal } : {});

export function createClient(options: ClientOptions) {
  const { baseUrl, retries = 2, timeoutMs = 1000 } = options;
  const wait = options.wait ?? realWait;

  async function get<T>(
    path: string,
    guard: Guard<T>,
    signal?: AbortSignal,
  ): Promise<Result<T>> {
    const url = new URL(path, baseUrl);
    for (let attempt = 0; ; attempt++) {
      const result = await send(url, {}, { timeoutMs, signal });
      if (result.ok) return check(result.value, guard);
      if (attempt >= retries || !retryable(result.error)) return result;
      try {
        await wait(100 * 2 ** attempt, signal);
      } catch {
        return fail({ kind: "aborted" });
      }
    }
  }

  async function post<T>(
    path: string,
    body: unknown,
    guard: Guard<T>,
  ): Promise<Result<T>> {
    const url = new URL(path, baseUrl);
    const init = { method: "POST", body: JSON.stringify(body) };
    const result = await send(url, init, { timeoutMs });
    return result.ok ? check(result.value, guard) : result;
  }

  return { get, post };
}

function check<T>(data: unknown, guard: Guard<T>): Result<T> {
  return guard(data) ? { ok: true, value: data } : fail({ kind: "shape" });
}
