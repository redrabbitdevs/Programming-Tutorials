export type ApiError =
  | { kind: "http"; status: number }
  | { kind: "network"; message: string }
  | { kind: "timeout" }
  | { kind: "aborted" }
  | { kind: "shape" };

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: ApiError };

export function fail<T>(error: ApiError): Result<T> {
  return { ok: false, error };
}
