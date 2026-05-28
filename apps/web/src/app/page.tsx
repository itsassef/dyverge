import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, isDemoRole, postLoginRedirect } from "@/lib/rbac";

export default async function HomePage() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  if (isDemoRole(raw)) {
    redirect(postLoginRedirect(raw));
  }
  redirect("/login");
}
