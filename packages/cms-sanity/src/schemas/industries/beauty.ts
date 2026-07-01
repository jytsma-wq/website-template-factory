import type { SanitySchemaDefinition } from "../../types";

export const beautyTemplateContentDocument = {
  name: "beautyTemplateContent",
  title: "Beauty and spa template content",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "treatments",
      title: "Treatments",
      type: "array",
      of: [
        {
          name: "beautyTreatment",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "slug", title: "Slug", type: "slug" },
            { name: "summary", title: "Summary", type: "text" },
            { name: "duration", title: "Duration", type: "string" },
            { name: "priceFrom", title: "Price from", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "expectations", title: "Expectations", type: "text" }
          ]
        }
      ]
    },
    {
      name: "practitioners",
      title: "Practitioners",
      type: "array",
      of: [
        {
          name: "beautyPractitioner",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "credentials", title: "Credentials", type: "string" },
            { name: "role", title: "Role", type: "string" },
            { name: "focus", title: "Focus", type: "text" },
            {
              name: "specialties",
              title: "Specialties",
              type: "array",
              of: [{ name: "specialty", type: "string" }]
            }
          ]
        }
      ]
    },
    {
      name: "services",
      title: "Services",
      type: "array",
      of: [{ name: "service", type: "object" }]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const beautySchemas = [beautyTemplateContentDocument] as const;
