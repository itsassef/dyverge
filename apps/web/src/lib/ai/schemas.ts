export type ReportDraftInput = {
  sampleId: string;
  structuredResults: string;
  priorMonitoring?: string;
  otkpReference?: string;
};

export type LongitudinalInput = {
  patientId: string;
  priorResults: string;
  currentResult: string;
};

export type DecisionRouteInput = {
  signalSummary: string;
  trustCheck: string;
  issueType: "delay" | "package" | "pilot" | "customer-risk" | "other";
  roleHint?: string;
};

function asObject(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}

export function parseReportDraftInput(body: unknown): ReportDraftInput {
  const o = asObject(body);
  if (typeof o.sampleId !== "string" || typeof o.structuredResults !== "string") {
    throw new Error("sampleId and structuredResults are required strings");
  }
  return {
    sampleId: o.sampleId,
    structuredResults: o.structuredResults,
    priorMonitoring: typeof o.priorMonitoring === "string" ? o.priorMonitoring : undefined,
    otkpReference: typeof o.otkpReference === "string" ? o.otkpReference : undefined,
  };
}

export function parseLongitudinalInput(body: unknown): LongitudinalInput {
  const o = asObject(body);
  if (
    typeof o.patientId !== "string" ||
    typeof o.priorResults !== "string" ||
    typeof o.currentResult !== "string"
  ) {
    throw new Error("patientId, priorResults, currentResult are required strings");
  }
  return {
    patientId: o.patientId,
    priorResults: o.priorResults,
    currentResult: o.currentResult,
  };
}

export function parseDecisionRouteInput(body: unknown): DecisionRouteInput {
  const o = asObject(body);
  if (typeof o.signalSummary !== "string" || typeof o.trustCheck !== "string") {
    throw new Error("signalSummary and trustCheck are required strings");
  }
  const issueType =
    o.issueType === "delay" ||
    o.issueType === "package" ||
    o.issueType === "pilot" ||
    o.issueType === "customer-risk" ||
    o.issueType === "other"
      ? o.issueType
      : "other";
  return {
    signalSummary: o.signalSummary,
    trustCheck: o.trustCheck,
    issueType,
    roleHint: typeof o.roleHint === "string" ? o.roleHint : undefined,
  };
}

