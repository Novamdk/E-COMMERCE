import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { AccentTitle } from './AccentTitle';

/**
 * The one heading treatment for homepage sections: a small uppercase
 * eyebrow, a serif title, and an optional underlined text link. Left-aligned
 * with the link on the right from sm up (SK's own layout, Dec 2026); every
 * section uses it so spacing and type never drift.
 *
 * @param {object} props
 * @param {string} props.id heading id, for the section's aria-labelledby
 * @param {string} props.title
 * @param {string} [props.eyebrow]
 * @param {{to: string, label: string}} [props.link]
 * @param {boolean} [props.isInverse] light text for dark surfaces
 */
export function SectionHeader({ id, title, eyebrow, link, isInverse = false, className }) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div>
        {eyebrow && (
          <p
            className={cn(
              'mb-3 text-[0.6875rem] font-semibold tracking-[0.18em] uppercase',
              isInverse ? 'text-gold-300' : 'text-gold-600',
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className="font-display text-display-sm sm:text-display font-normal tracking-[-0.02em]"
        >
          <AccentTitle text={title} />
        </h2>
      </div>
      {link && (
        <Link
          to={link.to}
          className="shrink-0 self-start text-[0.6875rem] font-semibold tracking-[0.16em] uppercase underline underline-offset-[6px] transition-opacity hover:opacity-60 sm:self-auto sm:pb-2"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
