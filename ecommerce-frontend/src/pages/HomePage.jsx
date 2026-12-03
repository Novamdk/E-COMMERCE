import { useCallback, useMemo } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { useAsync } from '@/hooks/useAsync';
import { usePageMeta } from '@/hooks/usePageMeta';
import { organizationLd, websiteLd } from '@/lib/seo';
import { getProducts } from '@/services/productService';
import { Button } from '@/components/ui/Button';
import { ErrorPanel } from '@/components/ui/ErrorPanel';
import { Container } from '@/components/layout/Container';
import { CONTACT, ROUTES, SOCIAL_LINKS } from '@/lib/constants';
import { useT } from '@/features/i18n';
import { ProductGrid } from '@/features/catalog';
import {
  ABOUT_PHOTO,
  ARGAN_DUO_CUTOUT,
  CategoryTiles,
  EYE_CREAM_CUTOUT,
  HeroSlideshow,
  HOME_VIDEOS,
  VideoWall,
} from '@/features/classic';

const BEST_SELLER_COUNT = 8;

/** One heading style for every home section, as the old site had. */
function SectionTitle({ id, children, className }) {
  return (
    <h2 id={id} className={`font-display text-3xl sm:text-4xl ${className ?? ''}`}>
      {children}
    </h2>
  );
}

/**
 * Classic version of the home page: today's skenvisiontime.com, section by
 * section, in its order and with its words, tidied by a designer's eye.
 *
 * Kept: the photo slideshow hero, About SK Envision, the five category
 * tiles, the Natural Ingredients band, Our Best Sellers, Our Latest Product
 * and the video wall. Left out: the "What our client says" star bars, which
 * were made-up figures (they added up to more than 100%), not real reviews.
 */
export default function HomePage() {
  const { language } = useT();
  const fetchProducts = useCallback(() => getProducts(language), [language]);
  const products = useAsync(fetchProducts);

  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  usePageMeta({
    path: '/',
    jsonLd: [
      organizationLd(origin, {
        phone: CONTACT.PHONE,
        email: CONTACT.EMAIL,
        sameAs: SOCIAL_LINKS.map((link) => link.href),
      }),
      websiteLd(origin),
    ],
  });

  // Best sellers: the store's own order (the bundles and the duo lead, as on
  // the old site). The latest products row shows the rest, so the two rows
  // no longer repeat the same four items.
  const bestSellers = useMemo(
    () => (products.data ?? []).slice(0, BEST_SELLER_COUNT),
    [products.data],
  );
  const latest = useMemo(
    () => (products.data ?? []).slice(BEST_SELLER_COUNT, BEST_SELLER_COUNT + 4),
    [products.data],
  );

  return (
    <>
      <HeroSlideshow />

      {/* About SK Envision */}
      <section aria-labelledby="about-heading" className="bg-surface-sunken py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle id="about-heading">About SK Envision</SectionTitle>
            <div className="text-content-muted mt-6 space-y-4 leading-relaxed">
              <p>
                At <strong className="text-content">SK Envision</strong>, we are passionate about
                creating premium natural hair and body care products that inspire confidence and
                support healthy beauty. We carefully select high-quality, naturally derived
                ingredients to develop formulas that nourish, protect, and revitalize your skin and
                hair without unnecessary harsh chemicals.
              </p>
              <p>
                Our commitment goes beyond beauty. We believe in clean, sustainable, and ethical
                skincare by using cruelty-free practices and environmentally responsible packaging
                whenever possible. Every product is designed to deliver effective results while
                being gentle enough for everyday use.
              </p>
            </div>
            <p className="text-content mt-6 text-lg font-semibold">
              <span className="text-gold-500">Natural Ingredients Only</span> is our philosophy for
              our beauty care products.
            </p>
            <Button to={ROUTES.SHOP} variant="outline" className="mt-8">
              Shop now <FiArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>

          <div className="relative">
            <img
              src={ABOUT_PHOTO}
              alt="A woman applying a cream mask at home"
              loading="lazy"
              decoding="async"
              className="rounded-panel shadow-lifted aspect-[3/2] w-full object-cover"
            />
            <img
              src={EYE_CREAM_CUTOUT}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute -right-2 -bottom-8 w-28 drop-shadow-xl sm:-right-6 sm:w-40"
            />
          </div>
        </Container>
      </section>

      <CategoryTiles />

      {/* Natural Ingredients */}
      <section
        aria-labelledby="ingredients-heading"
        className="from-surface-sunken via-gold-50 to-surface bg-gradient-to-r py-16 sm:py-20"
      >
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionTitle id="ingredients-heading">Natural Ingredients</SectionTitle>
            <div className="text-content-muted mt-6 space-y-4 leading-relaxed">
              <p>
                Our products are crafted with carefully selected natural ingredients that nourish,
                protect, and restore your skin and hair. Rich in botanical extracts, vitamins, and
                essential nutrients, each formula is designed to deliver gentle yet effective
                results without harsh chemicals.
              </p>
              <p>
                We believe in clean beauty that supports healthy skin, stronger hair, and everyday
                confidence while respecting nature. Experience the power of naturally inspired care
                with products made to enhance your beauty safely and sustainably.
              </p>
            </div>
            <Button to={ROUTES.SHOP} className="mt-8">
              Order now
            </Button>
          </div>
          <img
            src={ARGAN_DUO_CUTOUT}
            alt="SK Envision Argan Oil Shampoo and Conditioner"
            loading="lazy"
            decoding="async"
            className="mx-auto w-full max-w-sm drop-shadow-2xl"
          />
        </Container>
      </section>

      {/* Our Best Sellers */}
      <section aria-labelledby="bestsellers-heading" className="py-16 sm:py-24">
        <Container>
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle id="bestsellers-heading">Our Best Sellers</SectionTitle>
          </div>
          {products.error ? (
            <ErrorPanel
              title="Products could not load"
              error={products.error}
              onRetry={products.refetch}
            />
          ) : (
            <ProductGrid
              products={bestSellers}
              isLoading={products.loading}
              skeletonCount={BEST_SELLER_COUNT}
              columns={4}
            />
          )}
        </Container>
      </section>

      {/* Our Latest Product */}
      {latest.length > 0 && (
        <section aria-labelledby="latest-heading" className="pb-16 sm:pb-24">
          <Container>
            <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <SectionTitle id="latest-heading">Our Latest Products</SectionTitle>
            </div>
            <ProductGrid products={latest} columns={4} />
            <div className="mt-10 text-center">
              <Button to={ROUTES.SHOP} variant="outline">
                View more products <FiArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </Container>
        </section>
      )}

      <VideoWall videos={HOME_VIDEOS} />
    </>
  );
}
