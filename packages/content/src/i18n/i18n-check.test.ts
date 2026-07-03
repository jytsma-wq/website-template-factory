import { describe, expect, it } from "vitest";

import { validateI18nSetup } from "./validation";

describe("i18n check", () => {
  it("has complete required locale registry, base packs, and industry packs", () => {
    expect(validateI18nSetup()).toEqual([]);
  });
});
