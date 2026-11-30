import { describe, expect, it, vi } from "vitest";
import { isShareableOrigin, OG_IMAGE, socialCard } from "../lib/social-card";
import { metadata } from "../app/layout";

vi.mock("next/font/google", () => ({ Geist: () => ({ variable: "font", className: "font" }) }));

describe("social card", () => {
  it("announces the 1200x630 card only for a public https origin", () => {
    expect(isShareableOrigin("https://example.com")).toBe(true);
    expect(isShareableOrigin("http://example.com")).toBe(false);
    expect(isShareableOrigin("https://localhost:3000")).toBe(false);
    expect(isShareableOrigin("https://127.0.0.1")).toBe(false);
    expect(OG_IMAGE).toMatchObject({ url: "/og.png", width: 1200, height: 630 });
  });

  it("gives a public origin the image card and any other origin a text card", () => {
    // literal expectations: a helper that dropped the image would fail here
    expect(socialCard("https://example.com")).toEqual({
      openGraph: { images: [{ url: "/og.png", width: 1200, height: 630, alt: OG_IMAGE.alt }] },
      twitter: { card: "summary_large_image", images: [{ url: "/og.png", alt: OG_IMAGE.alt }] },
    });
    expect(OG_IMAGE.alt.length).toBeGreaterThan(0);
    expect(socialCard("http://localhost:3000")).toEqual({ openGraph: { images: [] }, twitter: { card: "summary", images: [] } });
  });

  it("puts the card on the root metadata that every page inherits", () => {
    const card = socialCard(String(metadata.metadataBase));
    expect(metadata.openGraph).toMatchObject(card.openGraph);
    expect(metadata.twitter).toMatchObject(card.twitter);
    // Pages fall back to their own Open Graph title for the X card only when the root sets no twitter title.
    expect(metadata.twitter).not.toHaveProperty("title");
    expect(metadata.twitter).not.toHaveProperty("description");
  });
});
