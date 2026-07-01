export const templateFamily = {
  category: "beauty-salon",
  plannedTemplates: 3,
  status: "planned"
} as const;

export {
  BeautySpaTemplate,
  beautySpaTemplateConfig,
  getBeautySpaSeo,
  isBeautySpaSlug,
  type BeautySpaTemplateProps
} from "./beauty-02-spa/preview";
