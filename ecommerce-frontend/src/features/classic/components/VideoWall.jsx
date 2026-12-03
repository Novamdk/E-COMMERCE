import { FaTiktok } from 'react-icons/fa';
import { cn } from '@/lib/cn';
import { SOCIAL_LINKS } from '@/lib/constants';

const TIKTOK = SOCIAL_LINKS.find((link) => link.id === 'tiktok');

/**
 * The grid of SK's own product videos from today's site. Polished: the clips
 * are vertical, so the tiles are too (9:16, nothing letterboxed), each shows
 * its first frame instead of a black box, the grid gets a heading and a link
 * to SK's TikTok, and on a phone it scrolls sideways.
 *
 * @param {object} props
 * @param {string[]} props.videos
 * @param {string} [props.title]
 * @param {string} [props.className]
 */
export function VideoWall({ videos, title = 'SK Envision in action', className }) {
  return (
    <section
      aria-labelledby="video-wall-heading"
      className={cn('bg-surface-sunken py-16 sm:py-20', className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="video-wall-heading" className="font-display text-3xl sm:text-4xl">
            {title}
          </h2>
          {TIKTOK && (
            <a
              href={TIKTOK.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
            >
              <FaTiktok aria-hidden="true" /> Follow @skenvisiontime
            </a>
          )}
        </div>
      </div>
      <ul
        className={cn(
          'mx-auto flex max-w-7xl snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:px-6 lg:grid lg:gap-4 lg:overflow-visible lg:px-10',
          videos.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-4',
        )}
      >
        {videos.map((src, index) => (
          <li key={src} className="w-[62vw] shrink-0 snap-start sm:w-[36vw] lg:w-auto">
            <video
              src={`${src}#t=0.5`}
              controls
              playsInline
              preload="metadata"
              controlsList="nodownload"
              aria-label={`SK Envision video ${index + 1}`}
              className="rounded-card aspect-[9/16] w-full bg-black object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
