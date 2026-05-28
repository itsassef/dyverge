import { NextResponse } from "next/server";
import { generateText } from "@/lib/ai/client";
import { buildReportDraftPrompt } from "@/lib/ai/prompts/reportDraft";
import { parseReportDraftInput } from "@/lib/ai/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const input = parseReportDraftInput(body);
    const userPrompt = buildReportDraftPrompt(input);

    let draft = "";
    try {
      draft = await generateText("report-draft", [
        {
          role: "system",
          content:
            "You produce grounded draft text only. Never fabricate medical facts.",
        },
        { role: "user", content: userPrompt },
      ]);
    } catch {
      draft =
        `Draft (fallback): Sample ${input.sampleId} shows structured signal updates. ` +
        "Please review against prior monitoring and OTKP references before sign-off.";
    }

    return NextResponse.json({
      ok: true,
      draft,
      grounded: true,
      mode: "hero-1-structured-report-draft",
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 },
    );
  }
}

