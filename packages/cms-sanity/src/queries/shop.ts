export const shopContentByTemplateQuery = `*[_type == "shopTemplateContent" && templateId == $templateId][0]{
  _id,
  _type,
  templateId,
  products[]{
    name,
    slug,
    description,
    price,
    images
  },
  collections[]{
    name,
    slug,
    description
  }
}`;
