export type AIProvider = "azure-openai" | "openai";

export type AIConfig = {
  provider: AIProvider | null;
  azure?: {
    endpoint: string;
    apiKey: string;
    apiVersion: string;
    deploymentReportDraft: string;
    deploymentLongitudinal: string;
    deploymentDecision?: string;
  };
  openai?: {
    apiKey: string;
    model: string;
  };
};

function getEnv(name: string): string | undefined {
  const value = process.env[name];
  return value && value.trim().length > 0 ? value.trim() : undefined;
}

export function getAIConfig(): AIConfig {
  const azureEndpoint = getEnv("AZURE_OPENAI_ENDPOINT");
  const azureApiKey = getEnv("AZURE_OPENAI_API_KEY");
  const azureApiVersion = getEnv("AZURE_OPENAI_API_VERSION");
  const deploymentReportDraft = getEnv("AZURE_OPENAI_DEPLOYMENT_REPORT_DRAFT");
  const deploymentLongitudinal = getEnv("AZURE_OPENAI_DEPLOYMENT_LONGITUDINAL");
  const deploymentDecision = getEnv("AZURE_OPENAI_DEPLOYMENT_DECISION");

  if (
    azureEndpoint &&
    azureApiKey &&
    azureApiVersion &&
    deploymentReportDraft &&
    deploymentLongitudinal
  ) {
    return {
      provider: "azure-openai",
      azure: {
        endpoint: azureEndpoint.replace(/\/$/, ""),
        apiKey: azureApiKey,
        apiVersion: azureApiVersion,
        deploymentReportDraft,
        deploymentLongitudinal,
        deploymentDecision,
      },
    };
  }

  const openaiApiKey = getEnv("OPENAI_API_KEY");
  const openaiModel = getEnv("OPENAI_MODEL") ?? "gpt-4o-mini";
  if (openaiApiKey) {
    return {
      provider: "openai",
      openai: { apiKey: openaiApiKey, model: openaiModel },
    };
  }

  return { provider: null };
}

export function assertAIConfigured(config: AIConfig): asserts config is AIConfig & { provider: AIProvider } {
  if (!config.provider) {
    throw new Error(
      "AI provider not configured. Set Azure/OpenAI keys in apps/web/.env.local.",
    );
  }
}

