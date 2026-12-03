import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/Image';
import { Rating } from '@/components/ui/Rating';
import { cn } from '@/lib/cn';
import { productPath } from '@/lib/constants';
import { formatCurrency } from '@/lib/formatCurrency';
import { cardImage as getCardImage, primaryImage } from '@/lib/productImage';
import { useCart } from '@/features/cart';
import { useT } from '@/features/i18n';
import { WishlistToggle } from '@/features/wishlist';

const GRID_SIZES = '(min-width: 1024px) 25vw, 50vw';

const BUTTON =
  'relative z-10 mt-4 inline-flex h-11 w-full items-center justify-center rounded-field bg-brand-700 px-4 text-[0.6875rem] font-semibold tracking-[0.12em] text-content-inverse uppercase transition-colors hover:bg-brand-800 disabled:pointer-events-none disabled:opacity-40';

/**
 * Classic version of the catalog tile, after today's skenvisiontime.com card:
 * the soft blush card, a white photo panel with the "Sale!" pill, the product
 * name, the crossed-out and current price, and a full-width black Add to cart
 * button. Polished: equal-height tiles, names clamped to two lines so prices
 * and buttons line up across a row, and a second photo on hover.
 *
 * @param {object} props
 * @param {object} props.product
 * @param {boolean} [props.isPriority] eager-load the image (first row only)
 * @param {boolean} [props.isFlush] kept for callers from the redesign; no effect here
 */
// eslint-disable-next-line no-unused-vars
export function ProductCard({ product, isPriority = false, isFlush = false }) {
  const { addItem } = useCart();
  const { t } = useT();

  const isOnSale = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
  const hasVariants = product.variants.sizes.length > 0 || product.variants.colors.length > 0;
  const isOutOfStock = product.stock <= 0;
  const href = productPath(product.slug);
  const mainImage = getCardImage(product);
  const firstPhoto = primaryImage(product);
  const hoverImage = product.images.find((name) => name !== firstPhoto) ?? null;

  return (
    <article className="group border-border bg-surface-sunken rounded-card relative flex h-full flex-col border p-3 sm:p-4">
      <div className="bg-surface-raised rounded-card relative overflow-hidden">
        <Link to={href} tabIndex={-1} aria-hidden="true" className="relative block">
          <Image
            name={mainImage}
            alt=""
            sizes={GRID_SIZES}
            ratio="aspect-square"
            fit="contain"
            priority={isPriority}
            isTransparent
            imgClassName="p-[4%] transition-opacity duration-500 group-hover:opacity-0"
          />
          {hoverImage && (
            <span
              aria-hidden="true"
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            >
              <Image
                name={hoverImage}
                alt=""
                sizes={GRID_SIZES}
                fit="contain"
                isTransparent
                className="size-full"
                imgClassName="p-[4%]"
              />
            </span>
          )}
        </Link>

        <span className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {isOnSale && (
            <span className="bg-surface-raised shadow-card rounded-full px-3 py-1 text-[0.6875rem] font-medium">
              Sale!
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-surface-raised text-content-muted shadow-card rounded-full px-3 py-1 text-[0.6875rem] font-medium">
              {t('product.soldOut')}
            </span>
          )}
        </span>
        <span className="absolute top-1.5 right-1.5 z-10">
          <WishlistToggle product={product} />
        </span>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="line-clamp-2 min-h-[2.6em] text-[0.9375rem] leading-snug font-semibold">
          {/* Stretched link: the whole tile is clickable, with one accessible name. */}
          <Link to={href} className="after:absolute after:inset-0 after:content-['']">
            {product.title}
          </Link>
        </h3>

        {product.reviewCount > 0 && (
          <div className="mt-1.5">
            <Rating value={product.rating} reviewCount={product.reviewCount} size="sm" />
          </div>
        )}

        <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3">
          {isOnSale && (
            <span className="text-content-subtle text-sm line-through">
              <span className="sr-only">Original price was </span>
              {formatCurrency(product.compareAtPrice)}
            </span>
          )}
          <span className={cn('text-base font-bold', isOnSale && 'text-content')}>
            {isOnSale && <span className="sr-only">Current price is </span>}
            {formatCurrency(product.price)}
          </span>
        </p>

        {hasVariants ? (
          <Link to={href} className={BUTTON}>
            Select options
          </Link>
        ) : (
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addItem(product, { qty: 1 })}
            aria-label={t('product.addToCartLabel', { title: product.title })}
            className={BUTTON}
          >
            {isOutOfStock ? t('product.soldOut') : 'Add to cart'}
          </button>
        )}
      </div>
    </article>
  );
}
