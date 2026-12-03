import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { cn } from '@/lib/cn';
import { PageBanner } from '@/features/classic';

/**
 * Classic version: the page's <h1> sits in the full-width photo banner, as on
 * today's site, and the breadcrumbs, short description and any actions sit
 * underneath in the page column. Always the first thing inside a PageShell,
 * so the banner pulls itself up over the shell's top padding.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.eyebrow] kept for the redesign's callers; not shown
 * @param {string} [props.description]
 * @param {{label: string, to?: string}[]} [props.breadcrumbs]
 * @param {import('react').ReactNode} [props.actions]
 * @param {string} [props.banner] which banner photo (see classic/assets.js)
 */
export function PageHeader({ title, description, breadcrumbs, actions, banner, className }) {
  return (
    <header className={cn('flex flex-col gap-6', className)}>
      <PageBanner title={title} image={banner} className="-mt-10 sm:-mt-14" />

      {(breadcrumbs?.length > 0 || description || actions) && (
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="max-w-2xl space-y-2">
            {breadcrumbs?.length > 0 && (
              <nav aria-label="Breadcrumb">
                <ol className="text-content-subtle flex flex-wrap items-center gap-1.5 text-sm">
                  {breadcrumbs.map((crumb, index) => (
                    <li key={crumb.label} className="flex items-center gap-1.5">
                      {index > 0 && <FiChevronRight aria-hidden="true" className="size-3.5" />}
                      {crumb.to ? (
                        <Link to={crumb.to} className="hover:text-content transition-colors">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span aria-current="page" className="text-content-muted">
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {description && <p className="text-content-muted">{description}</p>}
          </div>
          {actions}
        </div>
      )}
    </header>
  );
}
