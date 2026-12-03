import { Link } from 'react-router-dom';
import { categoryPath, ROUTES } from '@/lib/constants';
import { CATEGORY_TILES } from '../assets';

const tileHref = (tile) =>
  tile.category
    ? categoryPath(tile.category)
    : `${ROUTES.SHOP}?q=${encodeURIComponent(tile.search)}`;

/**
 * Today's row of five category tiles (hair serum, hair mask, foot peel mask,
 * dark spot, shampoo & conditioner). Polished: every tile now has a product
 * picture (the dark spot tile had none), all five share one size, one blush
 * ground and one label style, and on a phone they scroll sideways instead of
 * stacking into a long column.
 */
export function CategoryTiles() {
  return (
    <section aria-label="Shop by category" className="bg-surface py-14 sm:py-16">
      <ul className="mx-auto flex max-w-7xl snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:px-6 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-10">
        {CATEGORY_TILES.map((tile) => (
          <li key={tile.label} className="w-[44vw] shrink-0 snap-start sm:w-[30vw] lg:w-auto">
            <Link
              to={tileHref(tile)}
              className="group rounded-card from-surface-sunken to-gold-100 relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-gradient-to-b p-4"
            >
              <img
                src={tile.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 top-[8%] mx-auto h-[66%] w-auto max-w-[80%] object-contain drop-shadow-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
              />
              <span className="relative text-sm font-bold tracking-[0.08em] uppercase">
                {tile.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
