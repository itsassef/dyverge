import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, isDemoRole, type DemoRole } from "@/lib/rbac";

export async function GET() {
  const jar = await cookies();
  const raw = jar.get(SESSION_COOKIE)?.value;
  const role: DemoRole | null = isDemoRole(raw) ? raw : null;
  if (!role) {
    return NextResponse.json({ role: null }, { status: 401 });
  }
  return NextResponse.json({ role });
}
