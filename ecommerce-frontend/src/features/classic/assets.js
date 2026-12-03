/**
 * Photos and videos the classic version reuses from today's
 * skenvisiontime.com, loaded straight from the old site for this preview.
 * Before launch they get copied into the store (public/), because the old
 * WordPress site goes away when the domain moves.
 */
const UP = 'https://skenvisiontime.com/wp-content/uploads';

export const HERO_SLIDES = [
  `${UP}/2026/07/front-view-woman-practicing-selfcare-scaled.jpg`,
  `${UP}/2026/07/hands-holding-serum-containers-close-up-scaled.jpg`,
  `${UP}/2026/07/woman-applying-face-cream-scaled.jpg`,
  `${UP}/2026/07/woman-home-applying-cream-mask-scaled.jpg`,
];

export const ABOUT_PHOTO = `${UP}/2026/07/woman-home-applying-cream-mask-1536x1024.jpg`;
export const EYE_CREAM_CUTOUT = `${UP}/2026/07/%E7%9C%BC%E9%9C%9C1-removebg-preview-e1784802115150.png`;
export const ARGAN_DUO_CUTOUT = `${UP}/2023/01/61YQSvAIGuL._SL1000_-removebg-preview.png`;
export const LONG_HAIR_PHOTO = `${UP}/2026/07/216-super-effective-ways-to-how-to-get-smooth-hair_471367190.jpg.webp`;
export const AFFILIATE_PHOTO = `${UP}/2023/01/9a8a091f-0a1c-4b8e-9cef-ba4ee21252b9-e1784786546861.png`;

/** Page banners: the dark photo strip with the page name, as on every old page. */
export const BANNERS = {
  shop: HERO_SLIDES[1],
  about: HERO_SLIDES[0],
  contact: HERO_SLIDES[2],
  product: HERO_SLIDES[3],
  default: HERO_SLIDES[1],
};

export const CATEGORY_TILES = [
  {
    label: 'Hair Serum',
    category: 'hair-serum',
    image: `${UP}/2026/07/61uj7AD-IrL._SX466_-removebg-preview-e1784803096134.png`,
  },
  {
    label: 'Hair Mask',
    category: 'hair-mask',
    image: `${UP}/2026/07/71BjaBAp8ML._SX466_-removebg-preview.png`,
  },
  {
    label: 'Foot Peel Mask',
    category: 'foot-peel-mask',
    image: `${UP}/2026/07/71lDZjGjwzL-removebg-preview-e1784802865733.png`,
  },
  {
    label: 'Dark Spot',
    category: 'dark-spot',
    // The old tile had no picture; the eye cream cutout fills the gap.
    image: EYE_CREAM_CUTOUT,
  },
  {
    label: 'Shampoo & Conditioner',
    search: 'argan',
    image: ARGAN_DUO_CUTOUT,
  },
];

/** The video wall under the products on the old home page, in its order. */
export const HOME_VIDEOS = [
  `${UP}/2026/07/ssstik.io_@skenvisiontime_1785124539560.mp4`,
  `${UP}/2026/07/ssstik.io_@skenvisiontime_1785124568545.mp4`,
  `${UP}/2024/04/Facebook-video-ads-v3.mp4`,
  `${UP}/2024/04/Eye-cream.mp4`,
  `${UP}/2026/07/scottha-dark-spot-remover-1.mp4`,
  `${UP}/2026/07/ssstik.io_@skenvisiontime_1785124488075.mp4`,
  `${UP}/2026/07/S_K-D2-shampoo-ok.mp4`,
  `${UP}/2026/07/ssstik.io_@skenvisiontime_1785124435010.mp4`,
];

/** The About page's video row, in its order. */
export const ABOUT_VIDEOS = [
  `${UP}/2025/12/color-shampoo.mp4`,
  `${UP}/2025/12/dark-spot.mp4`,
  `${UP}/2025/12/hair-growth.mp4`,
  `${UP}/2025/12/hair-mask.mp4`,
  `${UP}/2024/08/083D4D90-D765-4CC3-A26D-AB242392169A.mp4`,
  `${UP}/2023/01/collagen.mp4`,
];

/** Each product's own video on the old site (from its description tab). */
export const PRODUCT_VIDEOS = {
  'hair-care-package': `${UP}/2026/07/7936-1-shampoo-sk-2026-_-2.mp4`,
  'argan-shampoo-conditioner': `${UP}/2025/12/argan-oil-shampoo-and-conditoner.mp4`,
  'argan-shampoo': `${UP}/2024/08/7936-shampoo-video-2026.mp4`,
  'argan-conditioner': `${UP}/2026/07/S_K-D2-shampoo-ok.mp4`,
  'lash-brow-serum': `${UP}/2024/07/EYE-LASH-VIDEO-1-2026.mp4`,
  'retinal-eye-lift': `${UP}/2024/04/Eye-cream.mp4`,
  'dark-spot-collagen-cream': `${UP}/2025/12/dark-spot.mp4`,
  'dark-spot-beauty-package': `${UP}/2026/07/scottha-dark-spot-remover-1.mp4`,
  'color-dye-shampoo': `${UP}/2025/12/color-shampoo.mp4`,
  'collagen-anti-aging-cream': `${UP}/2023/01/collagen.mp4`,
  'scalp-hair-serum': `${UP}/2025/12/hair-growth.mp4`,
  'repair-hair-mask': `${UP}/2025/12/hair-mask.mp4`,
  'foot-peel-mask': `${UP}/2023/01/Foot-Peel-Mask3.mp4`,
};
