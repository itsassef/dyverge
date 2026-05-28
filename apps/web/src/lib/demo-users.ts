import type { DemoRole } from "@/lib/rbac";

export type DemoAccount = {
  role: DemoRole;
  label: string;
  email: string;
  password: string;
};

/**
 * Demo-only accounts. Same Oncode Dyverge workspace for every persona — RBAC sets
 * default focus (exec vs ops vs research), per TASD “single journey” model.
 */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: "ceo",
    label: "CEO",
    email: "ceo.demo@dyverge.local",
    password: "Dyverge-CEO-2026!",
  },
  {
    role: "coo",
    label: "COO",
    email: "coo.demo@dyverge.local",
    password: "Dyverge-COO-2026!",
  },
  {
    role: "analyst",
    label: "Research Analyst",
    email: "analyst.demo@dyverge.local",
    password: "Dyverge-RX-2026!",
  },
];

export function verifyDemoCredentials(
  email: string,
  password: string,
): DemoRole | null {
  const normalized = email.trim().toLowerCase();
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === normalized && a.password === password,
  );
  return account ? account.role : null;
}
