import type {
  PractitionerContent,
  ServiceContent,
  TreatmentContent
} from "@website-template-factory/content";

import type { SanityBeautyDocument } from "../types";

export function mapSanityBeautyTreatments(
  doc: SanityBeautyDocument | null | undefined
): readonly TreatmentContent[] {
  return doc?.treatments ?? [];
}

export function mapSanityBeautyPractitioners(
  doc: SanityBeautyDocument | null | undefined
): readonly PractitionerContent[] {
  return doc?.practitioners ?? [];
}

export function mapSanityBeautyServices(
  doc: SanityBeautyDocument | null | undefined
): readonly ServiceContent[] {
  return doc?.services ?? [];
}
