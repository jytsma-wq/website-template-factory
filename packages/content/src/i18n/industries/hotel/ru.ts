import type { HotelIndustryTranslations } from "../../types";
import { industryTranslationPacks } from "../data";

export const hotelIndustryTranslations = industryTranslationPacks.hotel.ru
  .hotel satisfies HotelIndustryTranslations;
