import { NextResponse } from "next/server";
import { verifyDemoCredentials } from "@/lib/demo-users";
import { SESSION_COOKIE, postLoginRedirect } from "@/lib/rbac";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";

  const role = verifyDemoCredentials(email, password);
  if (!role) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const res = NextResponse.json({
    ok: true,
    role,
    redirect: postLoginRedirect(role),
  });
  res.cookies.set(SESSION_COOKIE, role, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
