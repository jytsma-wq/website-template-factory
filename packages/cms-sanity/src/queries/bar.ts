export const barContentByTemplateQuery = `*[_type == "barTemplateContent" && templateId == $templateId][0]{
  _id,
  _type,
  templateId,
  drinks[]{
    name,
    slug,
    description,
    price,
    images
  },
  events[]{
    title,
    date,
    time,
    description
  }
}`;
