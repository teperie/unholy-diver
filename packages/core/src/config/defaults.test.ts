import { describe, it, expect } from "vitest";
import { getDefaults, companyDefaults, institutionDefaults } from "./defaults.js";

describe("getDefaults", () => {
  it("returns company defaults for type company", () => {
    expect(getDefaults("company")).toBe(companyDefaults);
  });

  it("returns institution defaults for type institution", () => {
    expect(getDefaults("institution")).toBe(institutionDefaults);
  });

  it("returns company defaults as fallback for unknown type", () => {
    expect(getDefaults("unknown" as any)).toBe(companyDefaults);
  });
});

describe("companyDefaults", () => {
  it("has sections array with hero enabled", () => {
    const hero = companyDefaults.sections?.find((s) => s.id === "hero");
    expect(hero).toBeDefined();
    expect(hero?.enabled).not.toBe(false);
  });

  it("has sticky header type", () => {
    expect(companyDefaults.header?.type).toBe("sticky");
  });

  it("has detailed footer type", () => {
    expect(companyDefaults.footer?.type).toBe("detailed");
  });
});

describe("institutionDefaults", () => {
  it("has banner hero variant", () => {
    const hero = institutionDefaults.sections?.find((s) => s.id === "hero");
    expect(hero?.variant).toBe("banner");
  });

  it("has list features variant", () => {
    const features = institutionDefaults.sections?.find((s) => s.id === "features");
    expect(features?.variant).toBe("list");
  });

  it("has faq enabled", () => {
    const faq = institutionDefaults.sections?.find((s) => s.id === "faq");
    expect(faq?.enabled).not.toBe(false);
  });
});
