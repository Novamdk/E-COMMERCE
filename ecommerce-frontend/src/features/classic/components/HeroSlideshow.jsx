import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { ROUTES } from '@/lib/constants';
import { HERO_SLIDES } from '../assets';

const SLIDE_MS = 5000;

/**
 * The opening of today's home page: a full-width photo slideshow with a slow
 * zoom, under the "Welcome to / SK ENVISION" lockup and a Shop Now button.
 * Polished: a cross-fade instead of the sideways slide, a steady shade so the
 * copy always reads, a clearer type order (small label, big name, one line of
 * category, a short paragraph), the wholesale line as a real link, and
 * slide dots. The zoom stops for anyone who asks for reduced motion.
 */
export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % HERO_SLIDES.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[32rem] items-center overflow-hidden bg-black sm:min-h-[36rem] lg:min-h-[40rem]"
    >
      {HERO_SLIDES.map((src, slide) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          loading={slide === 0 ? 'eager' : 'lazy'}
          fetchPriority={slide === 0 ? 'high' : 'auto'}
          decoding="async"
          className={cn(
            'absolute inset-0 -z-20 size-full object-cover transition-[opacity,transform] ease-linear motion-reduce:transition-none',
            slide === index
              ? 'scale-110 opacity-100 duration-[1000ms,6000ms]'
              : 'scale-100 opacity-0 duration-[1000ms,0ms]',
          )}
        />
      ))}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-black/50" />

      <div className="mx-auto w-full max-w-3xl px-5 py-20 text-center text-white">
        <p className="text-sm font-medium tracking-[0.2em] uppercase opacity-90">Welcome to</p>
        <h1
          id="hero-heading"
          className="font-display mt-3 text-5xl leading-none tracking-tight sm:text-7xl lg:text-8xl"
        >
          SK ENVISION
        </h1>
        <p className="mt-5 text-xs font-semibold tracking-[0.22em] uppercase sm:text-sm">
          Store of natural hair and body care
        </p>
        <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-white/85 sm:text-base">
          Discover premium natural hair and body care products crafted with nourishing ingredients.
          Our gentle, eco-friendly formulas help you achieve healthier hair, radiant skin, and
          lasting confidence while caring for the environment.
        </p>
        <Button to={ROUTES.SHOP} variant="inverse" size="lg" className="mt-8">
          Shop now
        </Button>
        <p className="mt-6 text-sm text-white/80">
          <Link
            to={ROUTES.CONTACT}
            className="underline decoration-white/50 underline-offset-4 hover:decoration-white"
          >
            Wholesale SK beauty products for your store
          </Link>
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
        {HERO_SLIDES.map((src, slide) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(slide)}
            aria-label={`Show photo ${slide + 1} of ${HERO_SLIDES.length}`}
            aria-current={slide === index || undefined}
            className={cn(
              'h-1.5 rounded-full transition-all',
              slide === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80',
            )}
          />
        ))}
      </div>
    </section>
  );
}
