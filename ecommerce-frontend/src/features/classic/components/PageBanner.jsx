import { cn } from '@/lib/cn';
import { BANNERS } from '../assets';

/**
 * The dark photo strip with the page name in white capitals that opens every
 * page of today's site. Polished: one fixed height per breakpoint, a soft
 * even shade so the title always reads, and the photo centred on its subject.
 * It breaks out of the page container to run edge to edge.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {keyof typeof BANNERS} [props.image]
 * @param {'h1'|'p'} [props.as] use "p" when the page has its own <h1>
 * @param {boolean} [props.isBleed] break out of a surrounding container
 */
export function PageBanner({
  title,
  image = 'default',
  as: Tag = 'h1',
  isBleed = true,
  className,
}) {
  const src = BANNERS[image] ?? BANNERS.default;
  return (
    <div
      className={cn(
        'relative isolate grid h-44 place-items-center overflow-hidden sm:h-56 lg:h-72',
        isBleed && 'mr-[calc(50%-50vw)] ml-[calc(50%-50vw)] w-screen',
        className,
      )}
    >
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
      <Tag className="font-display px-4 text-center text-[1.75rem] leading-tight text-white uppercase sm:text-4xl lg:text-5xl">
        {title}
      </Tag>
    </div>
  );
}
