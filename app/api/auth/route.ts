import { NextResponse } from "next/server";
import { ADMIN_PASSWORD, clearAuthCookie, setAuthCookie, isAuthenticated } from "../../../lib/auth";

export async function GET() {
  return NextResponse.json({ authed: await isAuthenticated() });
}

export async function POST(request: Request) {
  const { password } = await request.json();
  if (password === ADMIN_PASSWORD) {
    await setAuthCookie();
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
}

export async function DELETE() {
  await clearAuthCookie();
  return NextResponse.json({ ok: true });
}
