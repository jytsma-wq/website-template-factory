import type { EventContent, RoomContent } from "@website-template-factory/content";

import type { SanityHotelDocument } from "../types";

export function mapSanityRooms(
  doc: SanityHotelDocument | null | undefined
): readonly RoomContent[] {
  return doc?.rooms ?? [];
}

export function mapSanityHotelOffers(
  doc: SanityHotelDocument | null | undefined
): readonly EventContent[] {
  return doc?.offers ?? [];
}
