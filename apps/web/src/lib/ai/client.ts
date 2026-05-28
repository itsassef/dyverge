import { assertAIConfigured, getAIConfig } from "@/lib/ai/config";

type ChatMessage = { role: "system" | "user"; content: string };

function normalizeContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((item) => (typeof item === "string" ? item : item?.text ?? ""))
      .join("\n");
  }
  return "";
}

export async function generateText(
  deployment: "report-draft" | "longitudinal" | "decision",
  messages: ChatMessage[],
): Promise<string> {
  const cfg = getAIConfig();
  assertAIConfigured(cfg);

  if (cfg.provider === "azure-openai") {
    const azure = cfg.azure!;
    const deploymentName =
      deployment === "report-draft"
        ? azure.deploymentReportDraft
        : deployment === "longitudinal"
          ? azure.deploymentLongitudinal
          : azure.deploymentDecision ?? azure.deploymentReportDraft;

    const url =
      `${azure.endpoint}/openai/deployments/${deploymentName}/chat/completions` +
      `?api-version=${encodeURIComponent(azure.apiVersion)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": azure.apiKey,
      },
      body: JSON.stringify({
        messages,
        temperature: 0.2,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`Azure OpenAI error: ${res.status} ${await res.text()}`);
    }
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    return normalizeContent(data.choices?.[0]?.message?.content);
  }

  const openai = cfg.openai!;
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${openai.apiKey}`,
    },
    body: JSON.stringify({
      model: openai.model,
      messages,
      temperature: 0.2,
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`OpenAI error: ${res.status} ${await res.text()}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: unknown } }>;
  };
  return normalizeContent(data.choices?.[0]?.message?.content);
}

