export function buildDecisionRoutePrompt(input: {
  signalSummary: string;
  trustCheck: string;
  issueType: "delay" | "package" | "pilot" | "customer-risk" | "other";
  roleHint?: string;
}): string {
  return [
    "You are Dyverge Decision Layer.",
    "Pick ONE route: recover | prioritise | package | pilot | defer.",
    "Then assign owner and explain expected value movement.",
    "",
    `Signal Summary: ${input.signalSummary}`,
    `Trust Check: ${input.trustCheck}`,
    `Issue Type: ${input.issueType}`,
    `Role Hint: ${input.roleHint ?? "not provided"}`,
    "",
    "Return JSON with keys:",
    '{"route":"recover|prioritise|package|pilot|defer","owner":"CEO|COO|Lab Manager|Commercial Head","rationale":"...","nextAction":"..."}',
  ].join("\n");
}

