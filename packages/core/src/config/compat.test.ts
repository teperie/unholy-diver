import { describe, it, expect } from "vitest";
import { checkSectionCompat, assertSectionCompat } from "./compat.js";

describe("checkSectionCompat", () => {
  it("returns empty array when all sections are compatible", () => {
    const errors = checkSectionCompat("company", [
      { id: "hero" },
      { id: "features" },
      { id: "cta" },
      { id: "contact" },
      { id: "faq" },
    ]);
    expect(errors).toHaveLength(0);
  });

  it("detects incompatible block for template type", () => {
    const errors = checkSectionCompat("homeshopping", [
      { id: "hero" },
      { id: "features" },
      { id: "contact" },
    ]);
    expect(errors).toHaveLength(2);
    expect(errors.map((e) => e.blockId)).toContain("features");
    expect(errors.map((e) => e.blockId)).toContain("contact");
  });

  it("skips disabled sections", () => {
    const errors = checkSectionCompat("homeshopping", [
      { id: "features", enabled: false },
      { id: "contact",  enabled: false },
    ]);
    expect(errors).toHaveLength(0);
  });

  it("ignores unknown block IDs (not in matrix)", () => {
    const errors = checkSectionCompat("company", [
      { id: "unknownBlock" },
    ]);
    expect(errors).toHaveLength(0);
  });

  it("institution template supports postFeed", () => {
    const errors = checkSectionCompat("institution", [
      { id: "postFeed" },
    ]);
    expect(errors).toHaveLength(0);
  });

  it("company template rejects postFeed", () => {
    const errors = checkSectionCompat("company", [
      { id: "postFeed" },
    ]);
    expect(errors).toHaveLength(1);
  });
});

describe("assertSectionCompat", () => {
  it("does not throw when all sections are compatible", () => {
    expect(() =>
      assertSectionCompat("institution", [
        { id: "hero" },
        { id: "features" },
        { id: "cta" },
        { id: "contact" },
        { id: "faq" },
      ])
    ).not.toThrow();
  });

  it("throws with descriptive message on incompatibility", () => {
    expect(() =>
      assertSectionCompat("community", [{ id: "contact" }])
    ).toThrow(/contact.*community/i);
  });
});
