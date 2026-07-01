import type { SanitySchemaDefinition } from "../../types";

export const seoObject = {
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    { name: "title", title: "Title", type: "localizedString" },
    { name: "description", title: "Description", type: "localizedText" },
    { name: "canonicalPath", title: "Canonical path", type: "string" },
    { name: "languages", title: "Language alternates", type: "object" },
    { name: "noIndex", title: "Noindex", type: "boolean" }
  ]
} as const satisfies SanitySchemaDefinition;

export const mediaAssetObject = {
  name: "mediaAsset",
  title: "Media asset",
  type: "object",
  fields: [
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "alt", title: "Alt text", type: "localizedString" },
    { name: "caption", title: "Caption", type: "localizedText" },
    { name: "licenseNote", title: "License note", type: "string" }
  ]
} as const satisfies SanitySchemaDefinition;

export const ctaObject = {
  name: "cta",
  title: "CTA",
  type: "object",
  fields: [
    { name: "label", title: "Label", type: "localizedString" },
    { name: "href", title: "Href", type: "string" },
    { name: "intent", title: "Intent", type: "string" },
    { name: "variant", title: "Variant", type: "string" }
  ]
} as const satisfies SanitySchemaDefinition;

export const formFieldObject = {
  name: "formField",
  title: "Form field",
  type: "object",
  fields: [
    { name: "name", title: "Machine name", type: "string" },
    { name: "label", title: "Label", type: "localizedString" },
    { name: "type", title: "Type", type: "string" },
    { name: "required", title: "Required", type: "boolean" },
    {
      name: "options",
      title: "Select options",
      type: "array",
      of: [{ name: "option", type: "string" }]
    },
    { name: "helperText", title: "Helper text", type: "localizedText" }
  ]
} as const satisfies SanitySchemaDefinition;

export const openingHourObject = {
  name: "openingHour",
  title: "Opening hour",
  type: "object",
  fields: [
    { name: "label", title: "Label", type: "localizedString" },
    { name: "line", title: "Line", type: "localizedString" }
  ]
} as const satisfies SanitySchemaDefinition;

export const commonObjects = [
  seoObject,
  mediaAssetObject,
  ctaObject,
  formFieldObject,
  openingHourObject
] as const;
