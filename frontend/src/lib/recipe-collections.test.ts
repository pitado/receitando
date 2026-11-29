import { describe, expect, it } from "vitest";
import { collectionsForRecipe, recipeCollections, relatedFromCollections } from "./recipe-collections";

describe("recipe discovery collections", () => {
  it("has unique public slugs and recipe links", () => {
    expect(new Set(recipeCollections.map(item => item.slug)).size).toBe(recipeCollections.length);
    for (const item of recipeCollections) {
      expect(item.recipes.length).toBeGreaterThan(1);
      expect(new Set(item.recipes.map(recipe => recipe.slug)).size).toBe(item.recipes.length);
    }
  });
  it("connects cuscuz to its two ingredient collections without self-links", () => {
    const slug = "santa-receita-cuscuz-de-inhame-com-coco";
    expect(collectionsForRecipe(slug).map(item => item.slug)).toEqual(["inhame", "coco"]);
    const related = relatedFromCollections(slug);
    expect(related.some(item => item.slug === "santa-receita-pure-de-inhame")).toBe(true);
    expect(related.some(item => item.slug === slug)).toBe(false);
    expect(new Set(related.map(item => item.slug)).size).toBe(related.length);
  });
});
