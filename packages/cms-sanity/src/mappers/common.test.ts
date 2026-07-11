import { describe, expect, it } from "vitest";

import { mapSanityNavigation, mapSanityPage } from "./common";

describe("Sanity common mappers", () => {
  it("normalizes client base paths in navigation links", () => {
    const navigation = mapSanityNavigation(
      {
        _id: "navigation",
        _type: "navigation",
        items: [
          {
            label: { en: "Menu" },
            slug: { current: "menu" }
          }
        ]
      },
      {
        locale: "en",
        basePath: "/client-restaurant/"
      }
    );

    expect(navigation).toEqual([
      {
        label: "Menu",
        slug: "menu",
        href: "/client-restaurant/menu"
      }
    ]);
  });

  it("derives page canonicals from the client base path", () => {
    const page = mapSanityPage(
      {
        _id: "menu-page",
        _type: "page",
        slug: { current: "menu" },
        title: { en: "Menu" },
        navLabel: { en: "Menu" },
        intro: { en: "Seasonal dishes." },
        seo: {
          en: {
            title: "Menu",
            description: "Seasonal dishes.",
            canonicalPath: "/showcase/menu"
          }
        }
      },
      {
        locale: "en",
        basePath: "/client-restaurant/"
      }
    );

    expect(page.seo.canonicalPath).toBe("/client-restaurant/menu");
  });
});
