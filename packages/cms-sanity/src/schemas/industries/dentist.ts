import type { SanitySchemaDefinition } from "../../types";

export const dentistTemplateContentDocument = {
  name: "dentistTemplateContent",
  title: "Dentist template content",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "treatments",
      title: "Treatments",
      type: "array",
      of: [
        {
          name: "dentistTreatment",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "slug", title: "Slug", type: "slug" },
            { name: "summary", title: "Summary", type: "text" },
            { name: "duration", title: "Duration", type: "string" },
            { name: "expectations", title: "Consultation-first expectations", type: "text" }
          ]
        }
      ]
    },
    {
      name: "practitioners",
      title: "Dentists and team",
      type: "array",
      of: [
        {
          name: "dentistPractitioner",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "credentials", title: "Credentials", type: "string" },
            { name: "role", title: "Role", type: "string" },
            { name: "focus", title: "Focus", type: "text" }
          ]
        }
      ]
    },
    {
      name: "insurance",
      title: "Insurance notes",
      type: "array",
      of: [{ name: "note", type: "string" }]
    },
    { name: "emergencyDisclaimer", title: "Emergency disclaimer", type: "text" }
  ]
} as const satisfies SanitySchemaDefinition;

export const dentistSchemas = [dentistTemplateContentDocument] as const;
