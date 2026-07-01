import type { SanitySchemaDefinition } from "../../types";

export const barTemplateContentDocument = {
  name: "barTemplateContent",
  title: "Bar template content",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "drinks",
      title: "Drinks",
      type: "array",
      of: [
        {
          name: "drink",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "slug", title: "Slug", type: "slug" },
            { name: "description", title: "Description", type: "text" },
            { name: "price", title: "Price", type: "string" },
            {
              name: "ingredients",
              title: "Ingredients",
              type: "array",
              of: [{ name: "ingredient", type: "string" }]
            }
          ]
        }
      ]
    },
    {
      name: "events",
      title: "Events",
      type: "array",
      of: [
        {
          name: "barEvent",
          type: "object",
          fields: [
            { name: "title", title: "Title", type: "string" },
            { name: "date", title: "Date", type: "date" },
            { name: "time", title: "Time", type: "string" },
            { name: "description", title: "Description", type: "text" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const barSchemas = [barTemplateContentDocument] as const;
