import { FiFeather, FiHeart, FiRefreshCw } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Container } from '@/components/layout/Container';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ROUTES } from '@/lib/constants';
import { useT } from '@/features/i18n';
import { ABOUT_VIDEOS, LONG_HAIR_PHOTO, PageBanner, VideoWall } from '@/features/classic';

const VALUES = [
  { icon: FiFeather, title: 'Natural Ingredients' },
  { icon: FiHeart, title: 'Cruelty Free' },
  { icon: FiRefreshCw, title: 'Recyclable Packaging' },
];

/**
 * Classic version of About Us: today's page, its words and order, tidied.
 * Banner, the "Natural Ingredients Only" story beside the long-hair photo,
 * the "Natural Beauty, Real Results" band, the values row and the videos.
 *
 * Changed: the band's old picture carried "91% / 89%" result figures, so it
 * shows the eye cream's own packshot instead; the "Carbon Natural" value is
 * left out until SK can back a carbon claim.
 */
export default function AboutPage() {
  const { t } = useT();
  usePageMeta({ title: t('nav.aboutUs'), description: t('seo.about'), path: '/about' });

  return (
    <>
      <PageBanner title="About us" image="about" isBleed={false} />

      <section aria-labelledby="about-story-heading" className="py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-gold-600 text-xs font-semibold tracking-[0.18em] uppercase">
              Home made beauty products
            </p>
            <h2
              id="about-story-heading"
              className="font-display mt-4 text-3xl leading-tight sm:text-4xl"
            >
              <span className="text-gold-500">Natural Ingredients Only</span> is our philosophy for
              our beauty care products.
            </h2>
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
              <p>
                Whether you’re looking for healthier hair, radiant skin, or a complete self-care
                routine, SK Envision is dedicated to providing trusted beauty solutions that combine
                nature, innovation, and quality. Our mission is to help you look and feel your best
                with products you can use with confidence every day.
              </p>
            </div>
          </div>
          <img
            src={LONG_HAIR_PHOTO}
            alt="A woman with long, smooth hair beside SK Envision Argan Oil Hair Mask"
            loading="lazy"
            decoding="async"
            className="rounded-panel shadow-lifted aspect-[4/5] w-full object-cover"
          />
        </Container>
      </section>

      <section aria-labelledby="results-heading" className="bg-surface-sunken py-16 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="bg-surface-raised rounded-panel shadow-card p-6">
            <Image
              name="retinal-eye-lift-0"
              alt="SK Envision anti-aging eye cream"
              sizes="(min-width: 1024px) 36rem, 100vw"
              ratio="aspect-square"
              fit="contain"
              isTransparent
            />
          </div>
          <div>
            <h2 id="results-heading" className="font-display text-3xl sm:text-4xl">
              Natural Beauty, Real Results
            </h2>
            <div className="text-content-muted mt-6 space-y-4 leading-relaxed">
              <p>
                Enhance your natural glow with our carefully crafted beauty products made from pure
                ingredients. Our formulas are designed to nourish, lift, and brighten your skin
                without harsh chemicals. Experience visible results and long-lasting care that keeps
                your skin healthy and radiant.
              </p>
              <p>
                Our skincare solutions are inspired by nature and backed by quality ingredients. We
                ensure every product delivers both care and confidence in your daily routine.
                Carefully selected ingredients help restore balance and natural softness. We believe
                beauty should be simple, safe, and effective for everyone.
              </p>
            </div>
            <Button to={ROUTES.SHOP} className="mt-8">
              Shop now
            </Button>
          </div>
        </Container>
      </section>

      <section aria-label="What we stand for" className="py-14 sm:py-16">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-3">
            {VALUES.map((value) => (
              <li
                key={value.title}
                className="border-border rounded-panel flex items-center gap-4 border p-5"
              >
                <span className="bg-gold-500 grid size-12 shrink-0 place-items-center rounded-full text-white">
                  <value.icon aria-hidden="true" className="size-5" />
                </span>
                <span className="font-semibold">{value.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <VideoWall videos={ABOUT_VIDEOS} />
    </>
  );
}
