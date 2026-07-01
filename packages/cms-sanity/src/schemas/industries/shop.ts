import type { SanitySchemaDefinition } from "../../types";

export const shopTemplateContentDocument = {
  name: "shopTemplateContent",
  title: "Shop template content",
  type: "document",
  fields: [
    { name: "templateId", title: "Template ID", type: "string" },
    {
      name: "products",
      title: "Products",
      type: "array",
      of: [
        {
          name: "product",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "slug", title: "Slug", type: "slug" },
            { name: "description", title: "Description", type: "text" },
            { name: "price", title: "Price", type: "string" },
            {
              name: "images",
              title: "Images",
              type: "array",
              of: [{ name: "image", type: "mediaAsset" }]
            }
          ]
        }
      ]
    },
    {
      name: "collections",
      title: "Collections",
      type: "array",
      of: [
        {
          name: "collection",
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "slug", title: "Slug", type: "slug" },
            { name: "description", title: "Description", type: "text" }
          ]
        }
      ]
    }
  ]
} as const satisfies SanitySchemaDefinition;

export const shopSchemas = [shopTemplateContentDocument] as const;
