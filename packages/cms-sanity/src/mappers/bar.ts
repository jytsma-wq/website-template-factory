import type { EventContent, ProductContent } from "@website-template-factory/content";

import type { SanityBarDocument } from "../types";

export function mapSanityDrinks(
  doc: SanityBarDocument | null | undefined
): readonly ProductContent[] {
  return doc?.drinks ?? [];
}

export function mapSanityBarEvents(
  doc: SanityBarDocument | null | undefined
): readonly EventContent[] {
  return doc?.events ?? [];
}
