import { createClient, type SanityClient } from "@sanity/client";

import { getSanityConfigurationWarning, getSanityEnv, isSanityConfigured } from "./env";
import type { SanityRuntimeConfig } from "./types";

export function createSanityClient(
  config: SanityRuntimeConfig = getSanityEnv()
): SanityClient | null {
  if (!isSanityConfigured(config)) {
    return null;
  }

  const baseConfig = {
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion,
    useCdn: config.useCdn
  };

  if (config.readToken) {
    return createClient({
      ...baseConfig,
      token: config.readToken
    });
  }

  return createClient(baseConfig);
}

export function shouldUseSanityContent(config: SanityRuntimeConfig = getSanityEnv()) {
  return isSanityConfigured(config);
}

export function explainSanityFallback(config: SanityRuntimeConfig = getSanityEnv()) {
  return getSanityConfigurationWarning(config);
}
