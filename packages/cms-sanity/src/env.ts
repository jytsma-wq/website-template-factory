import type { SanityRuntimeConfig } from "./types";

export type ConfiguredSanityRuntimeConfig = SanityRuntimeConfig & {
  projectId: string;
  dataset: string;
};

const defaultApiVersion = "2025-02-19";

export type SanityEnv = Record<string, string | undefined>;

export function getSanityEnv(env: SanityEnv = process.env): SanityRuntimeConfig {
  return {
    projectId: env.SANITY_PROJECT_ID,
    dataset: env.SANITY_DATASET,
    apiVersion: env.SANITY_API_VERSION ?? defaultApiVersion,
    readToken: env.SANITY_READ_TOKEN,
    studioProjectId: env.SANITY_STUDIO_PROJECT_ID,
    studioDataset: env.SANITY_STUDIO_DATASET,
    useCdn: !env.SANITY_READ_TOKEN
  };
}

export function isSanityConfigured(
  config: SanityRuntimeConfig
): config is ConfiguredSanityRuntimeConfig {
  return Boolean(config.projectId && config.dataset && config.apiVersion);
}

export function getSanityConfigurationWarning(config: SanityRuntimeConfig) {
  if (isSanityConfigured(config)) {
    return null;
  }

  return "Sanity contentSource requested but SANITY_PROJECT_ID, SANITY_DATASET, or SANITY_API_VERSION is missing; use static content instead.";
}
