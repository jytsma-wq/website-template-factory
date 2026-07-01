export const siteSettingsByTemplateQuery = `*[_type == "siteSettings" && templateId == $templateId][0]{
  _id,
  _type,
  templateId,
  defaultLocale,
  fallbackLocale,
  enabledLocales,
  directions,
  businessName,
  tagline,
  description,
  phone,
  emergencyPhone,
  email,
  address,
  hours
}`;

export const navigationByTemplateQuery = `*[_type == "navigation" && templateId == $templateId][0]{
  _id,
  _type,
  templateId,
  items[]{
    label,
    slug
  }
}`;

export const pagesByTemplateQuery = `*[_type == "templatePage" && templateId == $templateId] | order(order asc) {
  _id,
  _type,
  templateId,
  slug,
  title,
  navLabel,
  intro,
  seo
}`;

export const pageByTemplateAndSlugQuery = `*[_type == "templatePage" && templateId == $templateId && pageSlug == $slug][0] {
  _id,
  _type,
  templateId,
  slug,
  title,
  navLabel,
  intro,
  seo
}`;

export const galleryByTemplateQuery = `*[_type == "galleryItem" && templateId == $templateId] | order(order asc) {
  _id,
  _type,
  templateId,
  title,
  alt,
  tone,
  image{
    "url": asset->url,
    alt,
    caption
  }
}`;

export const testimonialsByTemplateQuery = `*[_type == "testimonial" && templateId == $templateId] | order(order asc) {
  _id,
  _type,
  templateId,
  quote,
  author,
  context,
  rating
}`;

export const faqByTemplateQuery = `*[_type == "faqItem" && templateId == $templateId] | order(order asc) {
  _id,
  _type,
  templateId,
  question,
  answer,
  category
}`;

export const formsByTemplateQuery = `*[_type == "formConfig" && templateId == $templateId] | order(order asc) {
  _id,
  _type,
  templateId,
  id,
  title,
  description,
  submitLabel,
  successMessage,
  fields
}`;
