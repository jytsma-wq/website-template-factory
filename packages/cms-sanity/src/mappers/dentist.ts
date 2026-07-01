import type {
  PractitionerContent,
  ServiceContent,
  TreatmentContent
} from "@website-template-factory/content";

import type { SanityDentistDocument } from "../types";

export function mapSanityDentistTreatments(
  doc: SanityDentistDocument | null | undefined
): readonly TreatmentContent[] {
  return doc?.treatments ?? [];
}

export function mapSanityDentistPractitioners(
  doc: SanityDentistDocument | null | undefined
): readonly PractitionerContent[] {
  return doc?.practitioners ?? [];
}

export function mapSanityDentistServices(
  doc: SanityDentistDocument | null | undefined
): readonly ServiceContent[] {
  return doc?.services ?? [];
}
