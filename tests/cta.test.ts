import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bookingFromSearch, ctaFromLink, offerFromNotes, publicBookingSearch } from "../src/lib/cta.ts";
import { GTM_CONTAINER_ID, googleTagSrc, shouldAskConsent } from "../src/lib/google-analytics.ts";

describe("call to action", () => {
  it("names a booking button and keeps the offer in the link", () => {
    const cta = ctaFromLink(
      "https://cal.com/hugo-blanchart-j9iuha/20?notes=Growth%20Sprint%20%242%2C000",
      "Discuss your growth sprint",
      "/pricing",
      "close",
    );
    assert.ok(cta);
    assert.equal(cta.name, "pricing-close-sprint");
    assert.equal(cta.offer, "sprint");
    const url = new URL(cta.url);
    assert.equal(url.pathname, "/hugo-blanchart-j9iuha/20");
    assert.equal(url.searchParams.get("utm_source"), "helixgrowth");
    assert.equal(url.searchParams.get("utm_medium"), "cta");
    assert.equal(url.searchParams.get("utm_campaign"), "sprint");
    assert.equal(url.searchParams.get("utm_content"), "pricing-close-sprint");
    assert.match(url.searchParams.get("notes") ?? "", /Growth Sprint/);
  });

  it("names the header button separately from the page button", () => {
    const header = ctaFromLink("https://cal.com/hugo-blanchart-j9iuha/20", "Let's talk", "/", "header");
    const close = ctaFromLink("https://cal.com/hugo-blanchart-j9iuha/20", "Let's grow your app", "/", "close");
    assert.equal(header?.name, "home-header-intro");
    assert.equal(close?.name, "home-close-intro");
  });

  it("counts the review email and ignores the published address", () => {
    const review = ctaFromLink(
      "mailto:hello@helixgrowth.io?subject=App%20Growth%20Review%20%24350",
      "Get your app reviewed",
      "/pricing",
      "review",
    );
    const address = ctaFromLink("mailto:hello@helixgrowth.io", "hello@helixgrowth.io", "/", "footer");
    assert.equal(review?.name, "pricing-review-email");
    assert.equal(review?.offer, "email");
    assert.equal(address, null);
  });

  it("reads a booking without the attendee", () => {
    const search = "?uid=abc123&email=person@example.com&attendeeName=Person&utm_content=home-header-intro";
    assert.deepEqual(bookingFromSearch(search), { uid: "abc123", cta: "home-header-intro" });
    assert.equal(publicBookingSearch(search), "?uid=abc123&utm_content=home-header-intro");
    assert.equal(bookingFromSearch("?email=person@example.com"), null);
  });

  it("recognises the extended offer notes", () => {
    assert.equal(offerFromNotes("Which offer are you interested in? Investigate ($2,150)"), "investigate");
    assert.equal(offerFromNotes("Growth Advisory"), "advisory");
    assert.equal(offerFromNotes(""), "intro");
  });
});

describe("analytics consent", () => {
  it("stays until cookies are accepted", () => {
    assert.equal(shouldAskConsent("G-TEST1234", null, false, false), true);
    assert.equal(shouldAskConsent("G-TEST1234", "denied", false, false), true);
    assert.equal(shouldAskConsent(null, null, false, true), true);
    assert.equal(shouldAskConsent(null, null, false, false), false);
    assert.equal(shouldAskConsent("G-TEST1234", "granted", false, true), false);
    assert.equal(shouldAskConsent("G-TEST1234", null, true, true), false);
  });

  it("loads the Helix Growth tag container", () => {
    assert.equal(GTM_CONTAINER_ID, "GTM-KQCRGC6B");
    assert.equal(googleTagSrc(), "https://www.googletagmanager.com/gtm.js?id=GTM-KQCRGC6B");
  });
});
