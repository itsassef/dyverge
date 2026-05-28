"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CasesApp from "@/components/cases/CasesApp";
import { defaultWorkspaceView, type DemoRole } from "@/lib/rbac";
import type { ViewType } from "@/components/cases/types";

export default function WorkspaceClient() {
  const router = useRouter();
  const [role, setRole] = useState<DemoRole | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const res = await fetch("/api/me");
      if (!res.ok) {
        if (!cancelled) {
          setRole(null);
          router.replace("/login");
        }
        return;
      }
      const data = (await res.json()) as { role: DemoRole };
      if (!cancelled) setRole(data.role);
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (role === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-on-surface">
        <p className="text-sm text-outline">Loading Dyverge workspace…</p>
      </div>
    );
  }

  if (role === null) {
    return null;
  }

  const initialView: ViewType = defaultWorkspaceView(role);

  return <CasesApp userRole={role} initialView={initialView} />;
}
