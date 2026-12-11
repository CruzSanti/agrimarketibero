import { describe, it, expect } from "vitest";
import { products, money } from "./catalog";
describe("catálogo simulado", () => {
  it("contiene productos válidos", () => {
    expect(products.length).toBeGreaterThan(0);
    expect(products.every((p) => p.price > 0 && p.available > 0)).toBe(true);
  });
  it("formatea COP", () => expect(money(50000)).toContain("50.000"));
});
