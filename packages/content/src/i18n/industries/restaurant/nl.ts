import type { RestaurantIndustryTranslations } from "../../types";
import { industryTranslationPacks } from "../data";

export const restaurantIndustryTranslations = industryTranslationPacks.restaurant.nl
  .restaurant satisfies RestaurantIndustryTranslations;
