import type { SanitySchemaDefinition } from "../../types";

export const localizedString = {
  name: "localizedString",
  title: "Localized string",
  type: "object",
  fields: [
    {
      name: "values",
      title: "Values",
      type: "array",
      of: [
        {
          name: "localizedStringValue",
          type: "object",
          fields: [
            { name: "locale", title: "Locale", type: "string" },
            { name: "value", title: "Value", type: "string" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const localizedText = {
  name: "localizedText",
  title: "Localized text",
  type: "object",
  fields: [
    {
      name: "values",
      title: "Values",
      type: "array",
      of: [
        {
          name: "localizedTextValue",
          type: "object",
          fields: [
            { name: "locale", title: "Locale", type: "string" },
            { name: "value", title: "Value", type: "text" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const localizedSlug = {
  name: "localizedSlug",
  title: "Localized slug",
  type: "object",
  fields: [
    {
      name: "values",
      title: "Values",
      type: "array",
      of: [
        {
          name: "localizedSlugValue",
          type: "object",
          fields: [
            { name: "locale", title: "Locale", type: "string" },
            { name: "value", title: "Value", type: "slug" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const localizationObjects = [localizedString, localizedText, localizedSlug] as const;
