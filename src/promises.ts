/**
 * Every customer promise on the page, in one place. Each one can be switched off (false); a switched-off promise
 * disappears everywhere: trust bar, hero checkmarks, sections, badges, FAQ and the size-exchange note.
 *
 * Switch one on only when it is agreed and true at launch: an advertised promise binds you, "garancija" has a legal
 * meaning in Slovenia, OEKO-TEX may be shown only with a valid certificate for this product, "Made in Europe" must be
 * confirmed by the supplier. Until then they stay false (default).
 */
export const promises = {
  /** Trial nights with free return / size exchange. false or a number of nights. */
  trialNights: false as false | number, // 60 when agreed
  /** Years of warranty against foam sagging. false or a number of years. */
  foamWarrantyYears: false as false | number, // 10 when agreed
  freeShipping: false,
  klarna: false,
  /** Outer cover washing temperature in °C (a product fact, on by default). */
  washTemp: 60 as false | number,
  oekoTex: false,
  madeInEurope: false,
  /** Discount on a spare cover bought with the bed, in %. Asked as interest in the waitlist form. */
  spareCoverDiscount: 10 as false | number,
}

/**
 * Social proof. Hidden while empty: the stars appear when reviewCount > 0, the reviews section when reviews has
 * items (to be filled from Judge.me or a similar export), media mentions when mediaMentions has items.
 */
export const proof = {
  rating: 0,
  reviewCount: 0,
  reviews: [] as { name: string; dog: string; text: string; rating: number; photo?: string }[],
  mediaMentions: [] as { name: string; url: string }[],
}
