export function buildReportDraftPrompt(input: {
  sampleId: string;
  structuredResults: string;
  priorMonitoring?: string;
  otkpReference?: string;
}): string {
  return [
    "You are TASD Hero 1 (Structured Report Drafting).",
    "Draft an oncology report narrative using only supplied facts.",
    "Rules:",
    "- Be concise and clinically neutral.",
    "- Mention uncertainty if data is incomplete.",
    "- Do not invent biomarker values or diagnoses.",
    "",
    `Sample ID: ${input.sampleId}`,
    `Structured Results: ${input.structuredResults}`,
    `Prior Monitoring: ${input.priorMonitoring ?? "Not provided"}`,
    `OTKP Reference: ${input.otkpReference ?? "Not provided"}`,
    "",
    "Output format:",
    "1) Summary paragraph",
    "2) Key findings bullets",
    "3) Follow-up points",
  ].join("\n");
}

