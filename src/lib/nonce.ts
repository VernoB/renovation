import { headers } from "next/headers";
import { connection } from "next/server";
import { isNonceCspEnabled } from "./csp";

/** Returns the per-request nonce only in nonce mode; otherwise undefined. */
export async function getNonce(): Promise<string | undefined> {
  if (!isNonceCspEnabled()) return undefined;
  return (await headers()).get("x-nonce") ?? undefined;
}

export async function requireNonceRendering() {
  if (!isNonceCspEnabled()) return;
  await connection();
}