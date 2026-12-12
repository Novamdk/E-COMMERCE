import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Container } from '@/components/layout/Container';
import { ROUTES } from '@/lib/constants';
import { useT } from '@/features/i18n';

const INGREDIENTS = ['argan', 'collagen', 'protein', 'botanicals'];

/**
 * Home page brand band (Dec 2026 redesign): the argan still life beside the
 * mission line and the four key ingredients, on the page surface.
 * Copy is shared with the About page, so the two never disagree.
 */
export function BrandStory() {
  const { t } = useT();

  return (
    <section aria-labelledby="brand-story-heading" className="bg-surface">
      <Container width="wide" className="pt-16 pb-16 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Image
            name="about-hero"
            alt={t('aboutPage.heroAlt')}
            sizes="(min-width: 1024px) 40rem, 100vw"
            ratio="aspect-[4/3] lg:aspect-[5/4]"
            className="rounded-panel overflow-hidden"
            imgClassName="object-[70%_50%]"
          />
          <div className="max-w-xl">
            <p className="text-gold-600 text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
              {t('home.ingredients.eyebrow')}
            </p>
            <h2
              id="brand-story-heading"
              className="font-display text-display-sm sm:text-display mt-4 font-normal tracking-[-0.02em]"
            >
              {t('aboutPage.title')}
            </h2>
            <p className="text-content-muted mt-5 text-lg leading-relaxed">
              {t('aboutPage.mission')}
            </p>
            <dl className="border-border-strong mt-8 grid gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-2">
              {INGREDIENTS.map((id) => (
                <div key={id}>
                  <dt className="font-display text-lg font-medium">
                    {t(`aboutPage.ingredients.${id}.name`)}
                  </dt>
                  <dd className="text-content-muted mt-1 text-sm leading-relaxed">
                    {t(`aboutPage.ingredients.${id}.body`)}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-9">
              <Button to={ROUTES.ABOUT} variant="outline">
                {t('home.ingredients.cta')}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
