import type { CollectionContent, ProductContent } from "@website-template-factory/content";

import type { SanityShopDocument } from "../types";

export function mapSanityProducts(
  doc: SanityShopDocument | null | undefined
): readonly ProductContent[] {
  return doc?.products ?? [];
}

export function mapSanityCollections(
  doc: SanityShopDocument | null | undefined
): readonly CollectionContent[] {
  return doc?.collections ?? [];
}
