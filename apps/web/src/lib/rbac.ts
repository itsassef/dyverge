export type DemoRole = "ceo" | "coo" | "analyst";
export type WorkspaceView =
  | "overview"
  | "boundary"
  | "labSignals"
  | "recovery"
  | "gapFinder"
  | "productisation"
  | "labs"
  | "governance"
  | "realisation"
  | "brief";

export const SESSION_COOKIE = "dyverge_role";

/** Primary Dyverge workspace — one journey for all personas (TASD PDF). */
export const WORKSPACE_PATH = "/workspace";

export function postLoginRedirect(_role: DemoRole): string {
  return WORKSPACE_PATH;
}

export const ROLE_DEFAULT_VIEW: Record<DemoRole, WorkspaceView> = {
  ceo: "overview",
  coo: "recovery",
  analyst: "labSignals",
};

export function defaultWorkspaceView(role: DemoRole): WorkspaceView {
  return ROLE_DEFAULT_VIEW[role];
}

export function roleCanAccessPath(role: DemoRole | undefined, pathname: string): boolean {
  if (!role) return false;
  if (pathname.startsWith("/api")) return true;

  if (pathname.startsWith(WORKSPACE_PATH)) return true;

  return false;
}

export function isDemoRole(value: string | undefined): value is DemoRole {
  return value === "ceo" || value === "coo" || value === "analyst";
}
