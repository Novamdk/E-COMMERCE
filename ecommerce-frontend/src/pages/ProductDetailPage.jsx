import { useCallback, useEffect } from 'react';
import { FiPackage } from 'react-icons/fi';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorPanel } from '@/components/ui/ErrorPanel';
import { Skeleton } from '@/components/ui/Skeleton';
import { Container } from '@/components/layout/Container';
import { PageShell } from '@/components/layout/PageShell';
import { useAsync } from '@/hooks/useAsync';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/lib/constants';
import { primaryImage, textureImage } from '@/lib/productImage';
import { breadcrumbLd, productLd } from '@/lib/seo';
import { trackViewedProduct } from '@/lib/klaviyo';
import { adViewItem } from '@/lib/adTags';
import { getProductBySlug } from '@/services/productService';
import { Gallery, ProductPurchasePanel, ProductReviews, RelatedProducts } from '@/features/catalog';
import { useT } from '@/features/i18n';
import { PageBanner, PRODUCT_VIDEOS } from '@/features/classic';

/** Two-column placeholder matching the loaded layout. */
function DetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
      <Skeleton className="aspect-square w-full" />
      <div className="space-y-5">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-8 w-4/5" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  );
}

/**
 * Olaplex-style product page: the gallery stays put on the left while the
 * buying column scrolls on the right, then an offer ticker, shoppable video
 * placeholders and related products.
 */
export default function ProductDetailPage() {
  const { slug } = useParams();
  const { t, language } = useT();
  const fetchProduct = useCallback(() => getProductBySlug(slug, language), [slug, language]);
  const { data: product, loading, error, refetch } = useAsync(fetchProduct);

  // Once per product shown, for browse-abandonment emails.
  const viewedId = product?.id;
  useEffect(() => {
    if (!viewedId) return;
    trackViewedProduct({ id: viewedId });
    adViewItem({ id: viewedId });
  }, [viewedId]);

  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  usePageMeta(
    product
      ? {
          title: product.title,
          description: product.description,
          path: `/shop/${product.slug}`,
          image: `/og/${product.slug}.jpg`,
          type: 'product',
          jsonLd: [
            productLd(product, origin, `/img/${primaryImage(product)}-800.avif`),
            breadcrumbLd(
              [
                { name: 'Home', path: '/' },
                { name: 'Shop', path: '/shop' },
                { name: product.title, path: `/shop/${product.slug}` },
              ],
              origin,
            ),
          ],
        }
      : { title: t('header.shop') },
  );

  if (loading) {
    return (
      <PageShell width="wide">
        <DetailSkeleton />
      </PageShell>
    );
  }

  if (error?.status === 404) {
    return (
      <PageShell width="narrow">
        <EmptyState
          icon={FiPackage}
          title={t('product.notFound')}
          body={t('product.notFoundBody')}
          action={<Button to={ROUTES.SHOP}>{t('header.shopAll')}</Button>}
        />
      </PageShell>
    );
  }

  if (error || !product) {
    return (
      <PageShell>
        <ErrorPanel title={t('product.loadError')} error={error} onRetry={refetch} />
      </PageShell>
    );
  }

  // The texture swatch from the collection hover becomes the last view.
  const texture = textureImage(product);
  const images = texture ? [...product.images, texture] : product.images;

  const video = PRODUCT_VIDEOS[product.slug];

  return (
    <>
      {/* Classic version: the old site's photo banner with the product name
          (the real <h1> stays in the purchase panel), then the product on
          the blush ground, as today. */}
      <PageBanner title={product.title} image="product" as="p" />
      <div className="bg-surface-sunken">
        <Container width="wide" className="pt-8 pb-16 lg:pt-12 lg:pb-24">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
            {/* Keyed by slug so navigating between products resets the selected
              image and the chosen variant, instead of carrying them over. */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Gallery key={product.slug} images={images} title={product.title} />
            </div>
            <ProductPurchasePanel key={product.slug} product={product} />
          </div>
        </Container>
      </div>

      {video && (
        <Container width="wide" className="py-16 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
            <video
              src={`${video}#t=0.5`}
              controls
              playsInline
              preload="metadata"
              controlsList="nodownload"
              aria-label={`${product.title} video`}
              className="rounded-panel mx-auto aspect-[9/16] w-full max-w-xs bg-black object-cover lg:max-w-none"
            />
            <div className="max-w-xl">
              <h2 className="font-display text-3xl">See it in action</h2>
              <p className="text-content-muted mt-4 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </Container>
      )}

      <Container width="wide" className="pb-20">
        <ProductReviews productId={product.id} />
        <RelatedProducts slug={product.slug} />
      </Container>
    </>
  );
}
