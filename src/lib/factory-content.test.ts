import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { factoryImages, factoryShowcase } from "./factory-content";

describe("factory content", () => {
  it("uses local factory images that exist in public assets", () => {
    const imagePaths = [
      ...Object.values(factoryImages),
      ...factoryShowcase.map((item) => item.image),
    ];

    for (const imagePath of imagePaths) {
      expect(imagePath).toMatch(/^\/images\/factory\//);
      expect(existsSync(join(process.cwd(), "public", imagePath))).toBe(true);
    }
  });

  it("provides showcase copy for factory presentation sections", () => {
    expect(factoryShowcase).toHaveLength(3);
    expect(factoryShowcase.map((item) => item.title)).toEqual([
      "In-House Mold Workshop",
      "Die-Casting Production",
      "Surface & Final Inspection",
    ]);
  });
});
