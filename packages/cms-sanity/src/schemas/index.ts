export { barSchemas } from "./industries/bar";
export { beautySchemas } from "./industries/beauty";
export { dentistSchemas } from "./industries/dentist";
export { hotelSchemas } from "./industries/hotel";
export { restaurantSchemas } from "./industries/restaurant";
export { shopSchemas } from "./industries/shop";
export { commonDocuments } from "./documents/common";
export { commonObjects } from "./objects/common";
export { localizationObjects } from "./objects/localized";

import { barSchemas } from "./industries/bar";
import { beautySchemas } from "./industries/beauty";
import { dentistSchemas } from "./industries/dentist";
import { hotelSchemas } from "./industries/hotel";
import { restaurantSchemas } from "./industries/restaurant";
import { shopSchemas } from "./industries/shop";
import { commonDocuments } from "./documents/common";
import { commonObjects } from "./objects/common";
import { localizationObjects } from "./objects/localized";

export const schemaTypes = [
  ...localizationObjects,
  ...commonObjects,
  ...commonDocuments,
  ...restaurantSchemas,
  ...hotelSchemas,
  ...beautySchemas,
  ...dentistSchemas,
  ...barSchemas,
  ...shopSchemas
] as const;
