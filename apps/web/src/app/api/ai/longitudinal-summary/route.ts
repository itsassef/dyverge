import { NextResponse } from "next/server";
import { generateText } from "@/lib/ai/client";
import { buildLongitudinalPrompt } from "@/lib/ai/prompts/longitudinalSummary";
import { parseLongitudinalInput } from "@/lib/ai/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const input = parseLongitudinalInput(body);
    const userPrompt = buildLongitudinalPrompt(input);

    let summary = "";
    try {
      summary = await generateText("longitudinal", [
        {
          role: "system",
          content:
            "You summarize longitudinal trends for pathologist review. No auto-release.",
        },
        { role: "user", content: userPrompt },
      ]);
    } catch {
      summary =
        `Fallback summary for ${input.patientId}: current result differs from prior trend. ` +
        "Please validate directional movement and confidence before final sign-off.";
    }

    return NextResponse.json({
      ok: true,
      summary,
      mode: "hero-2-longitudinal-comparison",
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 },
    );
  }
}

