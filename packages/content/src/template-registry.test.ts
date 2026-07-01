import { describe, expect, it } from "vitest";

import {
  beautySpaContent,
  beautySpaPageSlugs,
  beautySalonContent,
  beautySalonPageSlugs,
  createBeautySalonPath,
  createTemplateNavigation,
  createTemplatePath,
  createBeautySpaPath,
  createDentistCosmeticPath,
  createDentistClinicalPath,
  createHotelBoutiquePath,
  createHotelLuxuryPath,
  createRestaurantFineDiningPath,
  dentistCosmeticContent,
  dentistCosmeticPageSlugs,
  dentistClinicalContent,
  dentistClinicalPageSlugs,
  getBeautySalonPage,
  getBeautySpaPage,
  getDentistCosmeticPage,
  getDentistClinicalPage,
  getHotelBoutiquePage,
  getHotelLuxuryPage,
  getRestaurantFineDiningNavigation,
  getRestaurantPage,
  hotelBoutiqueContent,
  hotelBoutiquePageSlugs,
  getTemplateById,
  hotelLuxuryContent,
  hotelLuxuryPageSlugs,
  restaurantFineDiningContent,
  restaurantFineDiningPageSlugs,
  resolveTemplatePage,
  templateRegistry,
  type RoutableTemplatePage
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

  it("marks the pilot, Batch 1 and Batch 2 templates as complete", () => {
    const completedTemplates = templateRegistry
      .filter((template) => template.status === "complete")
      .map((template) => template.id);

    expect(completedTemplates).toEqual([
      "hotel-01-luxury",
      "hotel-02-boutique",
      "dentist-01-clinical",
      "dentist-02-premium-cosmetic",
      "beauty-01-salon",
      "beauty-02-spa",
      "restaurant-01-fine-dining"
    ]);

    expect(getTemplateById("restaurant-01-fine-dining").requiredPages).toEqual([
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

describe("batch two content", () => {
  it("contains required page slugs and locale-ready form content", () => {
    expect(hotelBoutiquePageSlugs).toContain("rooms/atelier-room");
    expect(dentistCosmeticPageSlugs).toContain("treatments/digital-smile-design");
    expect(beautySalonPageSlugs).toContain("services/copper-gloss-colour");

    expect(hotelBoutiqueContent.booking.fields.map((field) => field.name)).toContain("arrival");
    expect(dentistCosmeticContent.appointment.fields.map((field) => field.name)).toContain(
      "consultation"
    );
    expect(beautySalonContent.booking.fields.map((field) => field.name)).toContain("service");

    expect(dentistCosmeticContent.hero.safetyNote).toContain("clinician review");
  });

  it("derives Batch 2 paths and metadata from caller-provided base paths", () => {
    expect(createHotelBoutiquePath("/boutique", "rooms/atelier-room")).toBe(
      "/boutique/rooms/atelier-room"
    );
    expect(createDentistCosmeticPath("/cosmetic", "pricing-consultation")).toBe(
      "/cosmetic/pricing-consultation"
    );
    expect(createBeautySalonPath("/salon", "services/copper-gloss-colour")).toBe(
      "/salon/services/copper-gloss-colour"
    );

    expect(getHotelBoutiquePage("booking", "/boutique").seo).toEqual(
      expect.objectContaining({ canonicalPath: "/boutique/booking", locale: "en" })
    );
    expect(getDentistCosmeticPage("pricing-consultation", "/cosmetic").seo).toEqual(
      expect.objectContaining({ canonicalPath: "/cosmetic/pricing-consultation", locale: "en" })
    );
    expect(getBeautySalonPage("booking", "/salon").seo).toEqual(
      expect.objectContaining({ canonicalPath: "/salon/booking", locale: "en" })
    );
  });
});

describe("batch one content", () => {
  it("shares typed route helpers for paths, navigation and page SEO", () => {
    const pages: readonly RoutableTemplatePage<"" | "details">[] = [
      {
        slug: "",
        title: "Home",
        navLabel: "Home",
        intro: "Home intro.",
        seo: {
          title: "Home",
          description: "Home description.",
          canonicalPath: "/demo"
        }
      },
      {
        slug: "details",
        title: "Details",
        navLabel: "Details",
        intro: "Details intro.",
        seo: {
          title: "Details",
          description: "Details description.",
          canonicalPath: "/demo/details"
        }
      }
    ] as const;

    expect(createTemplatePath("/demo", "details")).toBe("/demo/details");
    expect(createTemplatePath("/demo", "")).toBe("/demo");
    expect(createTemplateNavigation("/demo", [{ label: "Details", slug: "details" }])).toEqual([
      { label: "Details", href: "/demo/details" }
    ]);
    expect(
      resolveTemplatePage<"" | "details", RoutableTemplatePage<"" | "details">>({
        pages,
        slug: "details",
        basePath: "/client-demo",
        locale: "en",
        templateLabel: "demo"
      }).seo
    ).toEqual(
      expect.objectContaining({
        canonicalPath: "/client-demo/details",
        locale: "en"
      })
    );
    expect(() =>
      resolveTemplatePage<"" | "details", RoutableTemplatePage<"" | "details">>({
        pages,
        slug: "missing" as "" | "details",
        basePath: "/demo",
        locale: "en",
        templateLabel: "demo"
      })
    ).toThrow("Unknown demo page: missing");
  });

  it("contains required page slugs and locale-ready form content", () => {
    expect(hotelLuxuryPageSlugs).toContain("rooms/signature-suite");
    expect(beautySpaPageSlugs).toContain("treatments/mineral-reset");
    expect(dentistClinicalPageSlugs).toContain("treatments/preventive-care");

    expect(hotelLuxuryContent.booking.fields.map((field) => field.name)).toContain("arrival");
    expect(beautySpaContent.booking.fields.map((field) => field.name)).toContain("treatment");
    expect(dentistClinicalContent.appointment.fields.map((field) => field.name)).toContain(
      "visitType"
    );

    expect(dentistClinicalContent.appointment.description).toContain("avoids sensitive health");
  });

  it("derives Batch 1 paths and metadata from caller-provided base paths", () => {
    expect(createHotelLuxuryPath("/hotel", "rooms/signature-suite")).toBe(
      "/hotel/rooms/signature-suite"
    );
    expect(createBeautySpaPath("/spa", "treatments/mineral-reset")).toBe(
      "/spa/treatments/mineral-reset"
    );
    expect(createDentistClinicalPath("/clinic", "appointment")).toBe("/clinic/appointment");

    expect(getHotelLuxuryPage("booking", "/hotel").seo).toEqual(
      expect.objectContaining({ canonicalPath: "/hotel/booking", locale: "en" })
    );
    expect(getBeautySpaPage("booking", "/spa").seo).toEqual(
      expect.objectContaining({ canonicalPath: "/spa/booking", locale: "en" })
    );
    expect(getDentistClinicalPage("appointment", "/clinic").seo).toEqual(
      expect.objectContaining({ canonicalPath: "/clinic/appointment", locale: "en" })
    );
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
