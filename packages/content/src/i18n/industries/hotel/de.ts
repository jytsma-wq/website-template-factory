import type { HotelIndustryTranslations } from "../../types";
import { industryTranslationPacks } from "../data";

export const hotelIndustryTranslations = industryTranslationPacks.hotel.de
  .hotel satisfies HotelIndustryTranslations;
