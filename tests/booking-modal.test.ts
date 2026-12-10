import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bookingConfig, bookingPath, isDirectClick } from "../src/lib/booking-modal.ts";

describe("booking modal", () => {
  it("reads the event path and keeps the offer notes", () => {
    const href = "https://cal.com/hugo-blanchart-j9iuha/20?notes=Growth%20Sprint%20%242%2C000&utm_content=pricing-close-sprint";
    assert.equal(bookingPath(href), "hugo-blanchart-j9iuha/20");
    assert.deepEqual(bookingConfig(href), {
      layout: "month_view",
      notes: "Growth Sprint $2,000",
      utm_content: "pricing-close-sprint",
    });
  });

  it("leaves email links and modified clicks alone", () => {
    assert.equal(bookingPath("mailto:hello@helixgrowth.io"), null);
    assert.equal(isDirectClick({ button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }), true);
    assert.equal(isDirectClick({ button: 0, metaKey: true, ctrlKey: false, shiftKey: false, altKey: false }), false);
  });
});
