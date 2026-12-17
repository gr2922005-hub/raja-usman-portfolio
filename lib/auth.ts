import { createHmac, timingSafeEqual, randomBytes } from "crypto";
import { cookies } from "next/headers";

const SECRET =
  process.env.ADMIN_SECRET ||
  "usman-portfolio-dev-secret-change-me";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "usman2024";
const COOKIE_NAME = "usman_admin";
const TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function sign(value: string) {
  return createHmac("sha256", SECRET).update(value).digest("hex");
}

export function createToken() {
  const expires = Date.now() + TTL_MS;
  const nonce = randomBytes(8).toString("hex");
  const payload = `${expires}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expires, nonce, sig] = parts;
  const payload = `${expires}.${nonce}`;
  const expected = sign(payload);
  if (sig.length !== expected.length) return false;
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  if (Number(expires) < Date.now()) return false;
  return true;
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(COOKIE_NAME)?.value);
}

export async function setAuthCookie() {
  const store = await cookies();
  store.set(COOKIE_NAME, createToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TTL_MS / 1000,
  });
}

export async function clearAuthCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
