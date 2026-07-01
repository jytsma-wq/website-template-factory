import type { SanitySchemaDefinition } from "../../types";

export const siteSettingsDocument = {
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "locale", title: "Locale" },
    { name: "business", title: "Business" }
  ],
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "defaultLocale", title: "Default locale", type: "string", group: "locale" },
    { name: "fallbackLocale", title: "Fallback locale", type: "string", group: "locale" },
    {
      name: "enabledLocales",
      title: "Enabled locales",
      type: "array",
      group: "locale",
      of: [{ name: "locale", type: "string" }]
    },
    { name: "directions", title: "Locale directions", type: "object", group: "locale" },
    { name: "businessName", title: "Business name", type: "localizedString", group: "business" },
    { name: "tagline", title: "Tagline", type: "localizedString", group: "business" },
    { name: "description", title: "Description", type: "localizedText", group: "business" },
    { name: "phone", title: "Phone", type: "string", group: "business" },
    { name: "emergencyPhone", title: "Emergency phone", type: "string", group: "business" },
    { name: "email", title: "Email", type: "string", group: "business" },
    { name: "address", title: "Address", type: "localizedText", group: "business" },
    {
      name: "hours",
      title: "Hours",
      type: "array",
      of: [{ name: "hour", type: "localizedString" }]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const navigationDocument = {
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "items",
      title: "Items",
      type: "array",
      of: [
        {
          name: "navigationItem",
          type: "object",
          fields: [
            { name: "label", title: "Label", type: "localizedString" },
            { name: "slug", title: "Slug", type: "localizedSlug" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const pageDocument = {
  name: "templatePage",
  title: "Template page",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "pageSlug", title: "Page slug key", type: "string" },
    { name: "order", title: "Order", type: "number" },
    { name: "slug", title: "Localized slug", type: "localizedSlug" },
    { name: "title", title: "Title", type: "localizedString" },
    { name: "navLabel", title: "Navigation label", type: "localizedString" },
    { name: "intro", title: "Intro", type: "localizedText" },
    { name: "seo", title: "SEO", type: "seo" }
  ]
} as const satisfies SanitySchemaDefinition;

export const galleryItemDocument = {
  name: "galleryItem",
  title: "Gallery item",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "order", title: "Order", type: "number" },
    { name: "title", title: "Title", type: "localizedString" },
    { name: "alt", title: "Alt text", type: "localizedString" },
    { name: "tone", title: "Tone", type: "string" },
    { name: "image", title: "Image", type: "mediaAsset" }
  ]
} as const satisfies SanitySchemaDefinition;

export const testimonialDocument = {
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "order", title: "Order", type: "number" },
    { name: "quote", title: "Quote", type: "localizedText" },
    { name: "author", title: "Author", type: "string" },
    { name: "context", title: "Context", type: "localizedString" },
    { name: "rating", title: "Rating", type: "number" }
  ]
} as const satisfies SanitySchemaDefinition;

export const faqDocument = {
  name: "faqItem",
  title: "FAQ item",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "order", title: "Order", type: "number" },
    { name: "question", title: "Question", type: "localizedString" },
    { name: "answer", title: "Answer", type: "localizedText" },
    { name: "category", title: "Category", type: "string" }
  ]
} as const satisfies SanitySchemaDefinition;

export const locationDocument = {
  name: "location",
  title: "Location",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "name", title: "Name", type: "localizedString" },
    { name: "address", title: "Address", type: "localizedText" },
    { name: "phone", title: "Phone", type: "string" },
    { name: "email", title: "Email", type: "string" },
    { name: "directionsUrl", title: "Directions URL", type: "url" }
  ]
} as const satisfies SanitySchemaDefinition;

export const formConfigDocument = {
  name: "formConfig",
  title: "Form config",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    { name: "id", title: "Form ID", type: "string" },
    { name: "order", title: "Order", type: "number" },
    { name: "title", title: "Title", type: "localizedString" },
    { name: "description", title: "Description", type: "localizedText" },
    { name: "submitLabel", title: "Submit label", type: "localizedString" },
    { name: "successMessage", title: "Success message", type: "localizedText" },
    { name: "fields", title: "Fields", type: "array", of: [{ name: "field", type: "formField" }] }
  ]
} as const satisfies SanitySchemaDefinition;

export const commonDocuments = [
  siteSettingsDocument,
  navigationDocument,
  pageDocument,
  galleryItemDocument,
  testimonialDocument,
  faqDocument,
  locationDocument,
  formConfigDocument
] as const;
