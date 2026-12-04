import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FiPause, FiPlay } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Container } from '@/components/layout/Container';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/cn';
import { useT } from '@/features/i18n';

/**
 * The photos from the old site's home slideshow, in the same order, each with
 * the crop that keeps the faces (or the product) in frame on a wide banner.
 */
const SLIDES = [
  { name: 'hero-slide-1', position: 'object-[50%_30%]' },
  { name: 'hero-slide-2', position: 'object-[45%_35%]' },
  { name: 'hero-slide-3', position: 'object-center' },
  { name: 'hero-slide-4', position: 'object-[50%_30%]' },
  { name: 'hero-slide-5', position: 'object-[35%_35%]' },
  { name: 'hero-slide-6', position: 'object-[50%_45%]' },
];

/** Same pace as the old site: a new photo every five seconds. */
const SLIDE_MS = 5000;

/**
 * Home banner: SK Envision's own photos crossfading behind the welcome line,
 * as on the current skenvisiontime.com. Autoplay stops for people who ask for
 * reduced motion, and a pause button and dots let anyone take control.
 */
export function Hero() {
  const { t } = useT();
  const [active, setActive] = useState(0);
  // null until the visitor presses pause or play; until then, follow their
  // system setting, so people who ask for reduced motion get a still banner.
  const [choice, setChoice] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const isPlaying = choice ?? !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const id = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('home.heroSlides.label')}
      className="bg-brand-900 relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.name}
            aria-hidden={index !== active}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000 ease-out',
              index === active ? 'opacity-100' : 'opacity-0',
            )}
          >
            <Image
              name={slide.name}
              alt=""
              sizes="100vw"
              ratio="size-full"
              priority={index === 0}
              imgClassName={cn(
                slide.position,
                'transition-transform duration-[6000ms] ease-out motion-reduce:transition-none',
                index === active && isPlaying ? 'scale-[1.06]' : 'scale-100',
              )}
            />
          </div>
        ))}
      </div>
      {/* A soft espresso wash keeps the white copy readable on every photo. */}
      <span
        aria-hidden="true"
        className="from-brand-900/80 via-brand-900/35 absolute inset-0 -z-10 bg-gradient-to-t to-transparent md:bg-gradient-to-r md:via-45%"
      />

      <Container
        width="wide"
        className="flex h-[min(calc(100svh-10rem),44rem)] min-h-[30rem] items-end pb-16 md:h-[34rem] md:min-h-0 md:items-center md:pb-0 lg:h-[40rem] xl:h-[44rem]"
      >
        <div className="text-content-inverse max-w-xl">
          <p className="text-gold-300 text-[0.6875rem] font-semibold tracking-[0.2em] uppercase">
            {t('home.heroSlides.welcome')}
          </p>
          <h1 className="font-display text-display sm:text-display-lg mt-3 tracking-tight md:mt-4">
            SK Envision
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed font-medium sm:text-lg md:mt-5">
            {t('home.heroSlides.tagline')}
          </p>
          <div className="mt-7 md:mt-8">
            <Button to={ROUTES.SHOP} variant="outline-inverse" size="lg">
              {t('home.heroSlides.cta')}
            </Button>
          </div>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setChoice(!isPlaying)}
          aria-label={isPlaying ? t('home.heroSlides.pause') : t('home.heroSlides.play')}
          className="text-content-inverse/90 hover:text-content-inverse grid size-7 place-items-center rounded-full"
        >
          {isPlaying ? (
            <FiPause aria-hidden="true" className="size-3.5" />
          ) : (
            <FiPlay aria-hidden="true" className="size-3.5" />
          )}
        </button>
        <ul className="flex items-center gap-2">
          {SLIDES.map((slide, index) => (
            <li key={slide.name}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={t('home.heroSlides.goTo', { index: index + 1 })}
                aria-current={index === active ? 'true' : undefined}
                className={cn(
                  'block h-1.5 rounded-full transition-all',
                  index === active
                    ? 'bg-content-inverse w-6'
                    : 'bg-content-inverse/50 hover:bg-content-inverse/80 w-1.5',
                )}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
