import "server-only";
import { webEnvironment } from "../config/env";
export async function apiGet<T>(
  path: `/v1/${string}`,
  decode: (data: unknown) => T,
): Promise<T> {
  const { apiUrl } = webEnvironment();
  if (!apiUrl) throw new Error("API unavailable");
  const response = await fetch(apiUrl + path, {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("API request failed");
  return decode(await response.json());
}
