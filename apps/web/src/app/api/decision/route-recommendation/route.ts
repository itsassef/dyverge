import { NextResponse } from "next/server";
import { generateText } from "@/lib/ai/client";
import { buildDecisionRoutePrompt } from "@/lib/ai/prompts/decisionRoute";
import { parseDecisionRouteInput } from "@/lib/ai/schemas";

function fallbackRoute(issueType: string) {
  if (issueType === "delay") {
    return {
      route: "recover",
      owner: "COO",
      rationale: "Turnaround risk and revenue delay are immediate.",
      nextAction: "Prioritise high-value delayed reports in 24-48h window.",
    };
  }
  if (issueType === "package") {
    return {
      route: "package",
      owner: "CEO",
      rationale: "Asset appears commercially ready and should be monetised first.",
      nextAction: "Approve top 2 OTKP candidates for packaging track.",
    };
  }
  if (issueType === "pilot") {
    return {
      route: "pilot",
      owner: "Commercial Head",
      rationale: "Partner-readiness evidence supports controlled paid pilot decision.",
      nextAction: "Approve pilot prerequisites and assign commercial owner.",
    };
  }
  return {
    route: "prioritise",
    owner: "COO",
    rationale: "Signal requires explicit triage before downstream commercial action.",
    nextAction: "Run trust check and assign accountable owner.",
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const input = parseDecisionRouteInput(body);
    const userPrompt = buildDecisionRoutePrompt(input);

    try {
      const raw = await generateText("decision", [
        {
          role: "system",
          content:
            "Return strictly valid JSON for route recommendation. No markdown fences.",
        },
        { role: "user", content: userPrompt },
      ]);
      const json = JSON.parse(raw) as {
        route: "recover" | "prioritise" | "package" | "pilot" | "defer";
        owner: "CEO" | "COO" | "Lab Manager" | "Commercial Head";
        rationale: string;
        nextAction: string;
      };
      return NextResponse.json({ ok: true, ...json });
    } catch {
      return NextResponse.json({ ok: true, ...fallbackRoute(input.issueType) });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 },
    );
  }
}

