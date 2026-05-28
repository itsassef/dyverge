"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { LogIn, UserRound, KeyRound, ClipboardCopy } from "lucide-react";
import { DEMO_ACCOUNTS } from "@/lib/demo-users";
import { postLoginRedirect, defaultWorkspaceView, type DemoRole } from "@/lib/rbac";

export default function LoginPage() {
  const router = useRouter();
  const firstScreenLabel: Record<DemoRole, string> = {
    ceo: "Value overview",
    coo: "Report recovery",
    analyst: "Lab signal to result",
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function signIn(body: { email: string; password: string }) {
    setError(null);
    setPending(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        redirect?: string;
      };
      if (!res.ok) {
        setError(data.error ?? "Sign-in failed");
        return;
      }
      router.push(data.redirect ?? "/");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  function autofill(account: (typeof DEMO_ACCOUNTS)[number]) {
    setEmail(account.email);
    setPassword(account.password);
    setError(null);
  }

  function fillAndLogin(role: DemoRole) {
    const account = DEMO_ACCOUNTS.find((a) => a.role === role);
    if (!account) return;
    void signIn({ email: account.email, password: account.password });
  }

  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] h-[40%] w-[40%] rounded-full bg-surface-container opacity-40 blur-[120px]" />
      </div>

      <div className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-8 px-gutter py-stack-lg xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:items-start xl:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full rounded-2xl border border-outline-variant bg-white p-8 shadow-[0px_10px_30px_rgba(15,23,42,0.06)]"
        >
          <div className="mb-6 flex items-center gap-3 text-primary">
            <LogIn className="h-8 w-8" strokeWidth={1.5} />
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight">
                Sign in
              </h1>
              <p className="text-sm text-on-surface-variant">
                Demo environment — use the table{` `}
                <span className="whitespace-nowrap xl:hidden">below</span>
                <span className="hidden xl:inline">beside this form</span>.
              </p>
            </div>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              void signIn({ email, password });
            }}
          >
            <div>
              <label
                htmlFor="demo-email"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-outline"
              >
                Email
              </label>
              <div className="relative">
                <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
                <input
                  id="demo-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low py-3 pl-10 pr-3 text-sm outline-none ring-primary/20 focus:ring-2"
                  placeholder="you@dyverge.local"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="demo-password"
                className="mb-1 block text-xs font-bold uppercase tracking-wider text-outline"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
                <input
                  id="demo-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low py-3 pl-10 pr-3 text-sm outline-none ring-primary/20 focus:ring-2"
                  placeholder="••••••••••••"
                />
              </div>
            </div>

            {error ? (
              <p className="rounded-lg bg-error-container px-3 py-2 text-sm text-on-error-container">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-on-primary transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {pending ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="relative z-0 min-h-0 min-w-0 w-full rounded-2xl border border-outline-variant bg-white p-6 shadow-[0px_10px_30px_rgba(15,23,42,0.04)]"
        >
          <h2 className="mb-1 font-display text-lg font-bold text-primary">
            Demo login details
          </h2>
          <p className="mb-6 text-sm text-on-surface-variant">
            One Dyverge workspace after login — the same TASD journey for every persona.
            CEO, COO and Research Analyst only change where you land first; report recovery,
            OTKP prioritisation, partner labs and pilot governance are steps inside this
            decision engine (not a separate &quot;cases&quot; product).
          </p>

          <div className="overflow-x-auto rounded-xl border border-outline-variant">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-surface-container-low text-xs uppercase tracking-wider text-outline">
                <tr>
                  <th className="px-4 py-3 font-bold">Role</th>
                  <th className="px-4 py-3 font-bold">Email</th>
                  <th className="px-4 py-3 font-bold">Password</th>
                  <th className="px-4 py-3 font-bold">After login</th>
                  <th className="px-4 py-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {DEMO_ACCOUNTS.map((row) => (
                  <tr key={row.role} className="bg-white hover:bg-surface-container-low/40">
                    <td className="px-4 py-3 font-semibold text-primary">
                      {row.label}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-on-surface">
                      {row.email}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-on-surface">
                      {row.password}
                    </td>
                    <td className="px-4 py-3 text-xs text-on-surface-variant">
                      <span className="font-mono">{postLoginRedirect(row.role)}</span>
                      <span className="mt-0.5 block text-[10px] text-outline">
                        Opens: {firstScreenLabel[row.role]} (
                        {defaultWorkspaceView(row.role)})
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => autofill(row)}
                          className="inline-flex items-center gap-1 rounded-lg border border-outline-variant bg-surface-container-low px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-primary hover:bg-surface-container"
                        >
                          <ClipboardCopy className="h-3.5 w-3.5" />
                          Autofill
                        </button>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => fillAndLogin(row.role)}
                          className="rounded-lg bg-secondary px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-on-secondary hover:opacity-90 disabled:opacity-60"
                        >
                          Sign in
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
