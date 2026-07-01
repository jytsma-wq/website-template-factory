import { describe, expect, it } from "vitest";

import {
  createRestaurantFineDiningPath,
  getRestaurantFineDiningNavigation,
  getRestaurantPage,
  getTemplateById,
  restaurantFineDiningContent,
  restaurantFineDiningPageSlugs,
  templateRegistry
} from "./index";

const requiredTemplateIds = [
  "hotel-01-luxury",
  "hotel-02-boutique",
  "hotel-03-resort",
  "dentist-01-clinical",
  "dentist-02-premium-cosmetic",
  "dentist-03-family",
  "beauty-01-salon",
  "beauty-02-spa",
  "beauty-03-aesthetic-clinic",
  "restaurant-01-fine-dining",
  "restaurant-02-bistro",
  "restaurant-03-fast-casual",
  "bar-01-cocktail",
  "bar-02-pub",
  "bar-03-rooftop",
  "shop-01-fashion",
  "shop-02-lifestyle",
  "shop-03-specialty"
] as const;

describe("template registry", () => {
  it("defines all 18 planned templates with status and preview metadata", () => {
    expect(templateRegistry.map((template) => template.id)).toEqual(requiredTemplateIds);

    for (const template of templateRegistry) {
      expect(template).toEqual(
        expect.objectContaining({
          category: expect.any(String),
          name: expect.any(String),
          positioning: expect.any(String),
          previewHref: expect.any(String),
          primaryCta: expect.any(String),
          secondaryCta: expect.any(String),
          status: expect.stringMatching(/^(not-started|in-progress|complete)$/),
          visualMood: expect.any(String)
        })
      );
    }
  });

  it("marks restaurant-01-fine-dining as the first completed template", () => {
    const template = getTemplateById("restaurant-01-fine-dining");

    expect(template.status).toBe("complete");
    expect(template.previewHref).toBe("/templates/restaurant-01-fine-dining");
    expect(template.requiredPages).toEqual([
      "Home",
      "Menu",
      "Tasting Menu",
      "About / Chef Story",
      "Gallery",
      "Private Dining",
      "Reservations",
      "Contact",
      "FAQ",
      "404"
    ]);
  });
});

describe("restaurant fine dining content", () => {
  it("contains the required page slugs and reservation form fields", () => {
    expect(restaurantFineDiningPageSlugs).toEqual([
      "",
      "menu",
      "tasting-menu",
      "chef-story",
      "gallery",
      "private-dining",
      "reservations",
      "contact",
      "faq"
    ]);

    expect(restaurantFineDiningContent.reservation.fields.map((field) => field.name)).toEqual([
      "name",
      "email",
      "date",
      "time",
      "partySize",
      "occasion"
    ]);
  });

  it("derives paths and metadata from a caller-provided base path", () => {
    const basePath = "/client-site";

    expect(restaurantFineDiningContent.locale).toEqual({
      defaultLocale: "en",
      fallbackLocale: "en",
      enabledLocales: ["en"],
      directions: { en: "ltr" }
    });
    expect(createRestaurantFineDiningPath(basePath, "")).toBe(basePath);
    expect(createRestaurantFineDiningPath(basePath, "reservations")).toBe(
      "/client-site/reservations"
    );
    expect(getRestaurantFineDiningNavigation(basePath).map((item) => item.href)).toEqual([
      "/client-site/menu",
      "/client-site/tasting-menu",
      "/client-site/chef-story",
      "/client-site/private-dining",
      "/client-site/reservations"
    ]);
    expect(getRestaurantPage("faq", basePath).seo).toEqual(
      expect.objectContaining({
        canonicalPath: "/client-site/faq",
        locale: "en"
      })
    );
  });
});
