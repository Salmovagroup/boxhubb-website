/**
 * Boxhubb's own branded photos, taken from the approved design at boxhubb.salmovagroup.com.
 * All are 1200 x 900. Replace with real job photos as they arrive, keeping the same keys.
 *
 * The older keys (hero, house, flat...) are kept as aliases so content files keep working.
 */
const W = 1200;
const H = 900;
const p = (file: string, alt: string) => ({ src: `/images/${file}`, width: W, height: H, alt });

const photos = {
  handshake: p("boxhubb-movers-greeting-customer-london-townhouse.webp", "Two Boxhubb movers with a box greeting a customer outside a London townhouse"),
  hallway: p("boxhubb-movers-carrying-boxes-into-london-home.webp", "Boxhubb movers carrying a box and a suitcase into a London home while the owners watch"),
  sofa: p("boxhubb-movers-carrying-wrapped-sofa-london.webp", "Two Boxhubb movers carrying a wrapped sofa up the steps of a London house"),
  family: p("boxhubb-mover-planning-family-house-move.webp", "Boxhubb team member going through a move plan on a tablet with a family"),
  van: p("boxhubb-van-loading-london-street.webp", "Boxhubb movers loading boxes into a branded van on a London street"),
  packing: p("boxhubb-packer-wrapping-glassware-kitchen.webp", "Boxhubb packer wrapping glassware into a labelled box in a London kitchen"),
  unit: p("boxhubb-storage-unit-london.webp", "Boxhubb team member loading boxes into a secure storage unit"),
  office: p("boxhubb-office-removals-london.webp", "Boxhubb movers wheeling labelled boxes and office chairs through a London office"),
  suitcases: p("boxhubb-mover-with-couple-and-suitcases.webp", "Boxhubb mover carrying a box beside a couple with suitcases outside their London home"),
  seniors: p("boxhubb-movers-helping-older-couple-downsize.webp", "Boxhubb movers carrying boxes for an older couple in their living room"),
};

export const images = {
  ...photos,
  // aliases used by the content files
  hero: photos.handshake,
  house: photos.family,
  office: photos.office,
  longDistance: photos.van,
  packing: photos.packing,
  manVan: photos.sofa,
  flat: photos.hallway,
  storage: photos.unit,
  fineArt: photos.seniors,
  team: photos.suitcases,
} as const;

export type ImageKey = keyof typeof images;

export const ogImage = { src: "/images/og-boxhubb-removals-london.jpg", width: 1200, height: 630 };
