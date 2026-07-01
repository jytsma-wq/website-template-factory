import type {
  EventContent,
  MenuItemContent,
  MenuSectionContent
} from "@website-template-factory/content";

import type { SanityRestaurantDocument } from "../types";

export function mapSanityMenuSections(
  doc: SanityRestaurantDocument | null | undefined
): readonly MenuSectionContent[] {
  return (doc?.menuSections ?? []).map((section) => ({
    name: section.name,
    description: section.description,
    items: section.items.map<MenuItemContent>((item) => {
      const mapped: MenuItemContent = {
        name: item.name,
        description: item.description,
        price: item.price
      };

      if (item.dietary) {
        mapped.dietary = item.dietary;
      }

      if (item.allergens) {
        mapped.allergens = item.allergens;
      }

      return mapped;
    })
  }));
}

export function mapSanityRestaurantEvents(
  doc: SanityRestaurantDocument | null | undefined
): readonly EventContent[] {
  return doc?.events ?? [];
}
