import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parsePricingEdition, readPricingEdition } from "../src/lib/pricing-edition.ts";

describe("pricing edition", () => {
  it("defaults to the current page", () => {
    assert.equal(parsePricingEdition(null), null);
    assert.equal(parsePricingEdition("editorial"), null);
    assert.equal(readPricingEdition(null, ""), "current");
    assert.equal(readPricingEdition(null, "?utm=1"), "current");
  });

  it("lets the query win over a saved choice", () => {
    assert.equal(readPricingEdition("extended", "?pricing=current"), "current");
    assert.equal(readPricingEdition("current", "pricing=extended"), "extended");
  });

  it("uses a saved choice when the address does not name one", () => {
    assert.equal(readPricingEdition("extended", ""), "extended");
    assert.equal(readPricingEdition("current", "?other=1"), "current");
  });

  it("ignores an unknown value", () => {
    assert.equal(readPricingEdition("editorial", "?pricing=glow"), "current");
    assert.equal(readPricingEdition("extended", "?pricing="), "extended");
  });
});
