import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/rbac";

export async function POST() {
  return NextResponse.json(
    { error: "Use POST /api/login with email and password" },
    { status: 405 },
  );
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
