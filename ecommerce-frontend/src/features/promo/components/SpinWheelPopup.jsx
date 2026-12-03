import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiCheck, FiX } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Input } from '@/components/ui/Input';
import { Overlay } from '@/components/ui/Overlay';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/cn';
import { EASE_IN_SOFT, EASE_OUT_SOFT } from '@/lib/motion';
import { NEWSLETTER_POPUP, PROMO_CODES, ROUTES, SPIN_WHEEL, STORAGE_KEYS } from '@/lib/constants';
import { email as validateEmail } from '@/lib/validators';
import { useCart } from '@/features/cart';
import { useT } from '@/features/i18n';
import { subscribeEmail } from '@/services/subscribeService';
import { ConfettiBurst } from './ConfettiBurst';
import { NewsletterPopup } from './NewsletterPopup';
import { SpinWheel } from './SpinWheel';
import { ARGAN_DUO_CUTOUT } from '@/features/classic';

const TITLE_ID = 'spin-wheel-title';
const PROMO = PROMO_CODES[SPIN_WHEEL.PROMO_CODE];
const LANDED_PAUSE_MS = 1100;
/** Classic version: the pop-up's buttons in bright terracotta, no black. */
const POP_BUTTON =
  'bg-[#c64f2c]! shadow-[0_12px_28px_-12px_rgba(223,100,64,0.8)] hover:bg-[#ad431f]!';
/** How long the party burst stays mounted after the wheel lands. */
const CONFETTI_MS = 2600;

/** Same entrance as Modal: rises on phones, scales in from centre above. */
const PANEL_MOTION = {
  initial: { opacity: 0, y: 28, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE_OUT_SOFT } },
  exit: { opacity: 0, y: 16, scale: 0.98, transition: { duration: 0.24, ease: EASE_IN_SOFT } },
};

/**
 * First-visit welcome offer, in a two-panel layout: the gift still life on
 * the left, the offer on the right. Spin, land on 25%, leave an email, and
 * the code is applied to the bag. Shown once per browser, never on checkout,
 * and only after a short delay so it does not ambush someone on arrival.
 * Any link to `?offer=welcome` (the hero's sign-up button) opens it at once,
 * even for someone who has already seen it.
 *
 * Built on Overlay directly (like Modal and Drawer) because the image panel
 * needs the full height of the dialog, which Modal's header row would break.
 *
 * Step: 'spin' → 'spinning' → 'landed' (brief pause) → 'won' (email form) → 'claimed'.
 */
export function SpinWheelPopup() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { t } = useT();
  const { applyPromo } = useCart();
  const [hasSeen, setHasSeen] = useLocalStorage(STORAGE_KEYS.SPIN_WHEEL, false);
  // Classic version: the old site's newsletter pop-up follows the wheel.
  // null = not due yet, { showAfter } = due from then, { done: true } = seen
  // or signed up already (the wheel's own sign-up counts).
  const [newsletter, setNewsletter] = useLocalStorage(STORAGE_KEYS.NEWSLETTER, null);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState('spin');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confettiOrigin, setConfettiOrigin] = useState(null);
  const wheelRef = useRef(null);

  const isCheckout = pathname.startsWith(ROUTES.CHECKOUT);

  // Once the wheel has been closed without signing up, the newsletter offer
  // is due a little later.
  useEffect(() => {
    if (!hasSeen || newsletter != null) return;
    setNewsletter({ showAfter: Date.now() + NEWSLETTER_POPUP.DELAY_AFTER_WHEEL_MS });
  }, [hasSeen, newsletter, setNewsletter]);
  const isWheelStep = step === 'spin' || step === 'spinning' || step === 'landed';

  // Hold on the stopped wheel for a beat so the 25% under the pointer lands.
  useEffect(() => {
    if (step !== 'landed') return undefined;
    const id = window.setTimeout(() => setStep('won'), LANDED_PAUSE_MS);
    return () => window.clearTimeout(id);
  }, [step]);

  // The wheel always lands on 25%: celebrate with a burst from the wheel.
  const handleSpinEnd = () => {
    setStep('landed');
    const box = wheelRef.current?.getBoundingClientRect();
    if (box) setConfettiOrigin({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };

  useEffect(() => {
    if (!confettiOrigin) return undefined;
    const id = window.setTimeout(() => setConfettiOrigin(null), CONFETTI_MS);
    return () => window.clearTimeout(id);
  }, [confettiOrigin]);

  useEffect(() => {
    if (hasSeen || isCheckout) return undefined;
    const id = window.setTimeout(() => setIsOpen(true), SPIN_WHEEL.OPEN_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [hasSeen, isCheckout]);

  // Any link to ?offer=welcome shows it straight away; closing drops the flag.
  const params = new URLSearchParams(search);
  const isRequested = params.get('offer') === 'welcome';
  const isNewsletterRequested = params.get('offer') === 'newsletter';

  const close = () => {
    setIsOpen(false);
    setHasSeen(true);
    if (!isRequested) return;
    params.delete('offer');
    const rest = params.toString();
    navigate({ pathname, search: rest ? `?${rest}` : '' }, { replace: true });
  };

  const handleClaim = (event) => {
    event.preventDefault();
    const message = validateEmail(email);
    if (message) {
      setError(message && t('quiz.unlock.emailError'));
      return;
    }
    applyPromo(PROMO.code);
    subscribeEmail({ email: email.trim(), source: 'Spin wheel' });
    setNewsletter({ done: true });
    setStep('claimed');
  };

  const closeNewsletter = () => {
    setNewsletter({ done: true });
    if (!isNewsletterRequested) return;
    params.delete('offer');
    const rest = params.toString();
    navigate({ pathname, search: rest ? `?${rest}` : '' }, { replace: true });
  };

  return (
    <>
      {confettiOrigin && <ConfettiBurst origin={confettiOrigin} />}
      <NewsletterPopup
        showAfter={newsletter?.showAfter ?? null}
        isBlocked={isCheckout || isOpen || isRequested || Boolean(newsletter?.done)}
        isForced={isNewsletterRequested}
        onSeen={() => setNewsletter({ done: true })}
        onClose={closeNewsletter}
      />
      <Overlay
        isOpen={isOpen || isRequested}
        onClose={close}
        titleId={TITLE_ID}
        containerClassName="items-end justify-center sm:items-center sm:p-4"
        panelClassName="max-h-[92dvh] w-full overflow-hidden rounded-t-panel sm:max-w-4xl sm:rounded-panel"
        panelMotion={PANEL_MOTION}
      >
        <button
          type="button"
          onClick={close}
          aria-label={t('welcome.close')}
          className="focus-visible:outline-gold-500 absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-[#7a3b26] transition-colors hover:bg-[#ffe2d5] focus-visible:rounded-full"
        >
          <FiX className="size-5" />
        </button>

        <div className="grid min-h-0 md:grid-cols-2">
          {/* Gift still life. A short banner on phones (offer steps only, so the
            wheel keeps the room it needs), the full left panel from md up. */}
          <div
            className={cn('relative md:block', isWheelStep ? 'hidden' : 'h-44 sm:h-56 md:h-auto')}
          >
            {/* Classic version: the old site's own pop-up picture, the argan
              shampoo and conditioner, on the site's blush ground instead of
              the dark amber gift photo. */}
            <div className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-[#ffece2] via-[#ffcbb0] to-[#f7a487] p-6 md:p-10">
              <span
                aria-hidden="true"
                className="absolute aspect-square w-[70%] rounded-full bg-[#fff3ec]/70 blur-2xl"
              />
              <img
                src={ARGAN_DUO_CUTOUT}
                alt="SK Envision Argan Oil Shampoo and Conditioner"
                loading="lazy"
                decoding="async"
                className="relative max-h-full w-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div
            data-lenis-prevent
            className="flex min-h-0 flex-col items-center overflow-y-auto overscroll-contain bg-[#fff7f2] px-6 pt-8 pb-6 text-center sm:px-10 md:min-h-[34rem] md:justify-center md:py-12"
          >
            <Image
              name="brand-mark"
              alt="SK Envision"
              sizes="5rem"
              ratio="aspect-[400/319]"
              fit="contain"
              isTransparent
              className="w-16"
            />

            {isWheelStep && (
              <div className="mt-5 flex w-full flex-col items-center">
                <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-[#c64f2c] uppercase">
                  {t('welcome.eyebrow')}
                </p>
                <h2
                  id={TITLE_ID}
                  className="font-display mt-2 text-3xl tracking-tight text-[#7a3b26] uppercase"
                >
                  {t('welcome.spinTitle')}
                </h2>
                <p className="mt-2 text-sm text-[#8a4f3a]">
                  {t('welcome.spinBody', { percent: PROMO.value })}
                </p>
                {/* Tapping the wheel itself spins it too, same as the button below.
                  Disabled once spinning, so it still spins only once. */}
                <button
                  ref={wheelRef}
                  type="button"
                  onClick={() => setStep('spinning')}
                  disabled={step !== 'spin'}
                  aria-label={t('welcome.spin')}
                  tabIndex={-1}
                  className="mt-6 block w-full cursor-pointer rounded-full [-webkit-tap-highlight-color:transparent] disabled:cursor-default"
                >
                  <SpinWheel
                    isSpinning={step === 'spinning' || step === 'landed'}
                    onSpinEnd={handleSpinEnd}
                  />
                </button>
                <Button
                  size="lg"
                  isFullWidth
                  className={cn('mt-7 max-w-xs', POP_BUTTON)}
                  onClick={() => setStep('spinning')}
                  disabled={step !== 'spin'}
                >
                  {step === 'spin' && t('welcome.spin')}
                  {step === 'spinning' && t('welcome.spinning')}
                  {step === 'landed' && t('welcome.landed', { percent: PROMO.value })}
                </Button>
              </div>
            )}

            {step === 'won' && (
              <form onSubmit={handleClaim} noValidate className="mt-6 w-full max-w-sm">
                <h2
                  id={TITLE_ID}
                  className="font-display text-4xl leading-none tracking-tight text-[#7a3b26] uppercase sm:text-5xl"
                >
                  {t('welcome.offerLine1', { percent: PROMO.value })}
                  <span className="block">{t('welcome.offerLine2')}</span>
                </h2>
                {/* TODO(owner): confirm these subscriber perks before launch. */}
                <p className="mt-4 text-sm font-semibold">{t('welcome.perks')}</p>
                <p className="text-content-muted mt-2 text-sm">{t('welcome.signUp')}</p>

                <label htmlFor="spin-email" className="sr-only">
                  {t('welcome.emailLabel')}
                </label>
                <Input
                  id="spin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError('');
                  }}
                  placeholder={t('welcome.emailPlaceholder')}
                  hasError={Boolean(error)}
                  aria-describedby="spin-email-feedback"
                  className="mt-6 h-12"
                />
                <p
                  id="spin-email-feedback"
                  aria-live="polite"
                  className="text-danger-600 mt-1 min-h-4 text-left text-xs"
                >
                  {error}
                </p>
                <Button type="submit" isFullWidth size="lg" className={cn('mt-2', POP_BUTTON)}>
                  {t('welcome.submit')}
                </Button>
              </form>
            )}

            {step === 'claimed' && (
              <div className="mt-6 w-full max-w-sm space-y-5">
                <h2
                  id={TITLE_ID}
                  className="font-display text-3xl tracking-tight text-[#7a3b26] uppercase"
                >
                  {t('welcome.claimedTitle')}
                </h2>
                <p className="text-content rounded-field flex items-center justify-center gap-2 bg-[#fde7db] px-4 py-3 text-sm font-medium">
                  <FiCheck aria-hidden="true" className="size-4 text-[#c64f2c]" />
                  {t('welcome.applied', { percent: PROMO.value })}
                </p>
                <p className="text-content-muted text-sm">
                  {t('welcome.codeBefore')}{' '}
                  <span className="text-content font-semibold tracking-[0.12em]">{PROMO.code}</span>
                  . {t('welcome.codeAfter')}
                </p>
                <Button isFullWidth size="lg" onClick={close} className={POP_BUTTON}>
                  {t('welcome.startShopping')}
                </Button>
              </div>
            )}

            {step !== 'claimed' && (
              <button
                type="button"
                onClick={close}
                className="mt-4 text-xs text-[#a0614b] underline underline-offset-4 hover:text-[#7a3b26]"
              >
                {t('welcome.noThanks')}
              </button>
            )}
          </div>
        </div>
      </Overlay>
    </>
  );
}
