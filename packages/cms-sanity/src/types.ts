import type {
  CollectionContent,
  EventContent,
  FAQContent,
  FormConfigContent,
  GalleryContent,
  MenuSectionContent,
  NavigationContent,
  PageContent,
  PractitionerContent,
  ProductContent,
  RoomContent,
  SEOContent,
  ServiceContent,
  TestimonialContent,
  TreatmentContent
} from "@website-template-factory/content";

export type LocalizedSanityValue<T> =
  | Record<string, T | undefined>
  | readonly {
      locale: string;
      value: T;
    }[];

export type SanityRuntimeConfig = {
  projectId: string | undefined;
  dataset: string | undefined;
  apiVersion: string;
  readToken: string | undefined;
  studioProjectId: string | undefined;
  studioDataset: string | undefined;
  useCdn: boolean;
};

export type SanityDocumentBase = {
  _id: string;
  _type: string;
  _createdAt?: string;
  _updatedAt?: string;
};

export type SanitySlug = {
  current?: string;
};

export type SanityMediaAsset = {
  url?: string;
  alt?: LocalizedSanityValue<string>;
  caption?: LocalizedSanityValue<string>;
};

export type SanitySiteSettingsDocument = SanityDocumentBase & {
  templateId?: string;
  defaultLocale?: string;
  fallbackLocale?: string;
  enabledLocales?: readonly string[];
  directions?: Record<string, "ltr" | "rtl">;
  businessName?: LocalizedSanityValue<string>;
  tagline?: LocalizedSanityValue<string>;
  description?: LocalizedSanityValue<string>;
  phone?: string;
  emergencyPhone?: string;
  email?: string;
  address?: LocalizedSanityValue<string>;
  hours?: readonly LocalizedSanityValue<string>[];
};

export type SanityNavigationDocument = SanityDocumentBase & {
  templateId?: string;
  items?: readonly {
    label?: LocalizedSanityValue<string>;
    slug?: SanitySlug | LocalizedSanityValue<SanitySlug | string>;
  }[];
};

export type SanitySEODocument = SanityDocumentBase & {
  templateId?: string;
  pageSlug?: string;
  seo?: LocalizedSanityValue<SEOContent>;
};

export type SanityPageDocument = SanityDocumentBase & {
  templateId?: string;
  slug?: SanitySlug | LocalizedSanityValue<SanitySlug | string>;
  title?: LocalizedSanityValue<string>;
  navLabel?: LocalizedSanityValue<string>;
  intro?: LocalizedSanityValue<string>;
  seo?: LocalizedSanityValue<SEOContent>;
};

export type SanityFAQDocument = SanityDocumentBase & {
  templateId?: string;
  question?: LocalizedSanityValue<string>;
  answer?: LocalizedSanityValue<string>;
  category?: string;
};

export type SanityGalleryDocument = SanityDocumentBase & {
  templateId?: string;
  title?: LocalizedSanityValue<string>;
  alt?: LocalizedSanityValue<string>;
  tone?: string;
  image?: SanityMediaAsset;
};

export type SanityTestimonialDocument = SanityDocumentBase & {
  templateId?: string;
  quote?: LocalizedSanityValue<string>;
  author?: string;
  context?: LocalizedSanityValue<string>;
  rating?: number;
};

export type SanityFormConfigDocument = SanityDocumentBase & {
  templateId?: string;
  id?: string;
  title?: LocalizedSanityValue<string>;
  description?: LocalizedSanityValue<string>;
  submitLabel?: LocalizedSanityValue<string>;
  successMessage?: LocalizedSanityValue<string>;
  fields?: FormConfigContent["fields"];
};

export type SanityRestaurantDocument = SanityDocumentBase & {
  templateId?: string;
  menuSections?: readonly MenuSectionContent[];
  events?: readonly EventContent[];
};

export type SanityHotelDocument = SanityDocumentBase & {
  templateId?: string;
  rooms?: readonly RoomContent[];
  offers?: readonly EventContent[];
};

export type SanityBeautyDocument = SanityDocumentBase & {
  templateId?: string;
  treatments?: readonly TreatmentContent[];
  practitioners?: readonly PractitionerContent[];
  services?: readonly ServiceContent[];
};

export type SanityDentistDocument = SanityBeautyDocument & {
  insurance?: readonly string[];
};

export type SanityBarDocument = SanityDocumentBase & {
  templateId?: string;
  drinks?: readonly ProductContent[];
  events?: readonly EventContent[];
};

export type SanityShopDocument = SanityDocumentBase & {
  templateId?: string;
  products?: readonly ProductContent[];
  collections?: readonly CollectionContent[];
};

export type MappedSanityCommonContent = {
  pages: readonly PageContent[];
  navigation: readonly NavigationContent[];
  gallery: readonly GalleryContent[];
  testimonials: readonly TestimonialContent[];
  faq: readonly FAQContent[];
};

export type SanitySchemaField = {
  name: string;
  title?: string;
  type: string;
  of?: readonly SanitySchemaDefinition[];
  fields?: readonly SanitySchemaField[];
  options?: Record<string, unknown>;
  validation?: unknown;
  description?: string;
  group?: string;
  hidden?: boolean;
  readOnly?: boolean;
};

export type SanitySchemaDefinition = {
  name: string;
  title?: string;
  type: string;
  fields?: readonly SanitySchemaField[];
  of?: readonly SanitySchemaDefinition[];
  groups?: readonly { name: string; title: string }[];
  preview?: Record<string, unknown>;
  options?: Record<string, unknown>;
  description?: string;
};
