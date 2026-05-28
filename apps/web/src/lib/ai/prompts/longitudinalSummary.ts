export function buildLongitudinalPrompt(input: {
  patientId: string;
  priorResults: string;
  currentResult: string;
}): string {
  return [
    "You are TASD Hero 2 (Longitudinal Monitoring Comparison).",
    "Summarize trend changes between previous and current results.",
    "Rules:",
    "- Keep to factual progression and trend interpretation.",
    "- Explicitly mention if trend confidence is low.",
    "- No treatment recommendation unless directly implied by data.",
    "",
    `Patient ID: ${input.patientId}`,
    `Prior Results: ${input.priorResults}`,
    `Current Result: ${input.currentResult}`,
    "",
    "Output format:",
    "1) Trend summary",
    "2) Material changes",
    "3) Review notes for pathologist",
  ].join("\n");
}

