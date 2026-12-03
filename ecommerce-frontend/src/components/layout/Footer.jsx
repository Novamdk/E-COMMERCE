import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiMail, FiPhone } from 'react-icons/fi';
import { SiFacebook, SiInstagram, SiPinterest, SiTiktok } from 'react-icons/si';
import {
  collectionPath,
  COLLECTIONS,
  CONTACT,
  ROUTES,
  SHOW_STORE_FINDER,
  SOCIAL_LINKS,
} from '@/lib/constants';
import { Image } from '@/components/ui/Image';
import { cn } from '@/lib/cn';
import { LanguageSelect, useT } from '@/features/i18n';
import { isPayPalEnabled } from '@/lib/backend';
import { Container } from './Container';
import { PaymentMethods } from './PaymentMethods';
import { SignUpBand } from './SignUpBand';

/** Labels are translation keys. */
const HELP_LINKS = [
  { to: ROUTES.CONTACT, label: 'footer.contact' },
  { to: ROUTES.SHIPPING, label: 'footer.shipping' },
  { to: ROUTES.RETURNS, label: 'footer.returns' },
  { to: ROUTES.ORDERS, label: 'footer.orders' },
];

const COMPANY_LINKS = [
  { to: ROUTES.ABOUT, label: 'footer.story' },
  { to: ROUTES.AFFILIATE, label: 'footer.affiliate' },
  ...(SHOW_STORE_FINDER ? [{ to: ROUTES.STORES, label: 'nav.findStore' }] : []),
  { to: ROUTES.WISHLIST, label: 'footer.wishlist' },
  { to: ROUTES.SIGN_IN, label: 'footer.signIn' },
];

/** Classic version: the legal links sit in one small row at the very bottom. */
const LEGAL_LINKS = [
  { to: ROUTES.PRIVACY, label: 'footer.privacy' },
  { to: ROUTES.TERMS, label: 'footer.terms' },
  { to: ROUTES.ACCESSIBILITY, label: 'footer.accessibility' },
  // Required by California law while the ad tags count as sharing.
  { to: `${ROUTES.PRIVACY}#choices`, label: 'footer.privacyChoices' },
];

const SOCIAL_ICONS = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  tiktok: SiTiktok,
  pinterest: SiPinterest,
};

const COLUMN_HEADING =
  'text-[0.6875rem] font-semibold tracking-[0.16em] text-content-inverse uppercase';
const COLUMN_LINK = 'text-sm text-content-inverse/65 transition-colors hover:text-content-inverse';

/**
 * Classic version: on phones each link group folds into a tap-to-open row,
 * so the footer is a few lines instead of a long list. From lg up every
 * group is an open column, as before.
 *
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.title
 * @param {import('react').ReactNode} props.children the group's <li> links
 */
function FooterGroup({ id, title, children }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav aria-labelledby={id} className="border-content-inverse/15 border-b lg:border-0">
      <h2 id={id} className={COLUMN_HEADING}>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={`${id}-links`}
          className="flex w-full items-center justify-between py-4 text-left uppercase lg:pointer-events-none lg:mb-5 lg:py-0"
        >
          {title}
          <FiChevronDown
            aria-hidden="true"
            className={cn('size-4 transition-transform lg:hidden', isOpen && 'rotate-180')}
          />
        </button>
      </h2>
      <ul
        id={`${id}-links`}
        className={cn(
          'grid grid-cols-2 gap-x-4 gap-y-3 pb-5 lg:block lg:space-y-3 lg:pb-0',
          !isOpen && 'hidden',
        )}
      >
        {children}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { t } = useT();

  return (
    <footer className="bg-surface-inverse text-content-inverse mt-16 sm:mt-24">
      <Container width="wide" className="py-12 lg:py-20">
        <SignUpBand />

        <div className="mt-10 grid lg:mt-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-16">
          <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-5 lg:mb-0 lg:block lg:max-w-sm lg:space-y-6">
            <Link
              to={ROUTES.HOME}
              aria-label="SK Envision — home"
              className="grid size-20 shrink-0 place-items-center rounded-full bg-white transition-opacity hover:opacity-90 sm:size-32 lg:size-40"
            >
              <Image
                name="brand-mark"
                alt=""
                sizes="8rem"
                ratio="aspect-[400/319]"
                fit="contain"
                isTransparent
                className="w-12 sm:w-20 lg:w-24"
              />
            </Link>

            <ul aria-label={t('footer.social')} className="flex gap-2 lg:pt-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.id];
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t('footer.socialLink', { network: social.label })}
                      className="border-content-inverse/25 text-content-inverse/80 hover:border-gold-400 hover:text-gold-300 grid size-10 place-items-center rounded-full border transition-colors"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>

            <address className="flex w-full flex-wrap gap-x-6 gap-y-2 not-italic lg:flex-col lg:gap-3">
              <a href={CONTACT.PHONE_HREF} className={`${COLUMN_LINK} flex items-center gap-2.5`}>
                <FiPhone aria-hidden="true" className="size-4 shrink-0" />
                {CONTACT.PHONE}
              </a>
              <a
                href={`mailto:${CONTACT.EMAIL}`}
                className={`${COLUMN_LINK} flex items-center gap-2.5 break-all`}
              >
                <FiMail aria-hidden="true" className="size-4 shrink-0" />
                {CONTACT.EMAIL}
              </a>
            </address>
          </div>

          <FooterGroup id="footer-shop" title={t('footer.shop')}>
            <li>
              <Link to={ROUTES.SHOP} className={COLUMN_LINK}>
                {t('footer.shopAll')}
              </Link>
            </li>
            {Object.entries(COLLECTIONS).map(([slug, collection]) => (
              <li key={slug}>
                <Link to={collectionPath(slug)} className={COLUMN_LINK}>
                  {t(collection.title)}
                </Link>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup id="footer-help" title={t('footer.help')}>
            {HELP_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={COLUMN_LINK}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup id="footer-company" title={t('footer.company')}>
            {COMPANY_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={COLUMN_LINK}>
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </FooterGroup>
        </div>

        <div className="lg:border-content-inverse/15 mt-8 grid gap-6 lg:mt-16 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:border-t lg:pt-8">
          <PaymentMethods />
          <div className="text-content-inverse/50 space-y-3 text-xs lg:text-right">
            <LanguageSelect tone="inverse" />
            <ul className="flex flex-wrap gap-x-4 gap-y-1 lg:justify-end">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-content-inverse transition-colors">
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
            <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
            {/* Only while checkout is still the demo; gone once PayPal is set up. */}
            {!isPayPalEnabled && <p>{t('footer.demo')}</p>}
          </div>
        </div>
      </Container>
    </footer>
  );
}
