import type { SanitySchemaDefinition } from "../../types";

export const hotelTemplateContentDocument = {
  name: "hotelTemplateContent",
  title: "Hotel template content",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "rooms",
      title: "Rooms",
      type: "array",
      of: [
        {
          name: "room",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "slug", title: "Slug", type: "slug" },
            { name: "summary", title: "Summary", type: "text" },
            { name: "sleeps", title: "Sleeps", type: "string" },
            { name: "size", title: "Size", type: "string" },
            { name: "priceFrom", title: "Price from", type: "string" },
            {
              name: "amenities",
              title: "Amenities",
              type: "array",
              of: [{ name: "amenity", type: "string" }]
            }
          ]
        }
      ]
    },
    {
      name: "offers",
      title: "Offers",
      type: "array",
      of: [
        {
          name: "hotelOffer",
          type: "object",
          fields: [
            { name: "title", title: "Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "date", title: "Date", type: "string" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const hotelSchemas = [hotelTemplateContentDocument] as const;
