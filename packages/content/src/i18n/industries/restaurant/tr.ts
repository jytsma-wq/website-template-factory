import type { RestaurantIndustryTranslations } from "../../types";
import { industryTranslationPacks } from "../data";

export const restaurantIndustryTranslations = industryTranslationPacks.restaurant.tr
  .restaurant satisfies RestaurantIndustryTranslations;
