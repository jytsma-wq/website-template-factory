import type { SanitySchemaDefinition } from "../../types";

export const restaurantTemplateContentDocument = {
  name: "restaurantTemplateContent",
  title: "Restaurant template content",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "menuSections",
      title: "Menu sections",
      type: "array",
      of: [
        {
          name: "menuSection",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "description", title: "Description", type: "text" },
            {
              name: "items",
              title: "Items",
              type: "array",
              of: [
                {
                  name: "menuItem",
                  type: "object",
                  fields: [
                    { name: "name", title: "Name", type: "string" },
                    { name: "description", title: "Description", type: "text" },
                    { name: "price", title: "Price", type: "string" },
                    {
                      name: "dietary",
                      title: "Dietary tags",
                      type: "array",
                      of: [{ name: "tag", type: "string" }]
                    },
                    {
                      name: "allergens",
                      title: "Allergens",
                      type: "array",
                      of: [{ name: "allergen", type: "string" }]
                    }
                  ]
                }
              ]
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
          name: "restaurantEvent",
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

export const restaurantSchemas = [restaurantTemplateContentDocument] as const;
