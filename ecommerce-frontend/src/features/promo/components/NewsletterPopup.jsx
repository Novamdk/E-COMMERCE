import { useEffect, useState } from 'react';
import { FiCheck, FiX } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Overlay } from '@/components/ui/Overlay';
import { EASE_IN_SOFT, EASE_OUT_SOFT } from '@/lib/motion';
import { NEWSLETTER_POPUP, PROMO_CODES } from '@/lib/constants';
import { email as validateEmail } from '@/lib/validators';
import { useCart } from '@/features/cart';
import { subscribeEmail } from '@/services/subscribeService';

const TITLE_ID = 'newsletter-popup-title';
const PROMO = PROMO_CODES[NEWSLETTER_POPUP.PROMO_CODE];
const INK = 'text-[#7a3b26]';

const PANEL_MOTION = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE_OUT_SOFT } },
  exit: { opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.24, ease: EASE_IN_SOFT } },
};

/**
 * Classic version: the old skenvisiontime.com newsletter pop-up, in its own
 * words, dressed in the spin wheel's bright nudes. The spin wheel decides
 * when it is due (a while after the wheel was closed without signing up);
 * this only opens it, signs the email up the same way the wheel does, and
 * puts the 10% + free shipping code in the bag.
 *
 * @param {object} props
 * @param {number | null} props.showAfter epoch ms it may open from; null = not due
 * @param {boolean} props.isBlocked true on checkout, where it never opens
 * @param {boolean} [props.isForced] ?offer=newsletter opens it at once
 * @param {() => void} props.onSeen signed up: never show it again
 * @param {() => void} props.onClose closed: never show it again
 */
export function NewsletterPopup({ showAfter, isBlocked, isForced = false, onSeen, onClose }) {
  const { applyPromo } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    if (showAfter == null || isBlocked) return undefined;
    const wait = Math.max(0, showAfter - Date.now());
    const id = window.setTimeout(() => setIsOpen(true), wait);
    return () => window.clearTimeout(id);
  }, [showAfter, isBlocked]);

  const close = () => {
    setIsOpen(false);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = validateEmail(email);
    if (message) {
      setError('Please enter a valid email address.');
      return;
    }
    applyPromo(PROMO.code);
    subscribeEmail({ email: email.trim(), source: 'Newsletter popup' });
    setIsSubscribed(true);
    setIsOpen(true);
    onSeen();
  };

  return (
    <Overlay
      isOpen={isOpen || isForced}
      onClose={close}
      titleId={TITLE_ID}
      containerClassName="items-center justify-center p-4"
      panelClassName="w-full max-w-md overflow-hidden rounded-panel bg-[#fff7f2]!"
      panelMotion={PANEL_MOTION}
    >
      <div
        aria-hidden="true"
        className="h-2 bg-gradient-to-r from-[#ffcca9] via-[#ec7a63] to-[#ecc15f]"
      />
      <button
        type="button"
        onClick={close}
        aria-label="Close newsletter offer"
        className={`absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full bg-white/90 transition-colors hover:bg-[#ffe2d5] focus-visible:rounded-full focus-visible:outline-[#c64f2c] ${INK}`}
      >
        <FiX className="size-5" />
      </button>

      <div className="px-6 pt-12 pb-10 text-center sm:px-10">
        {isSubscribed ? (
          <div className="space-y-4">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#ffe2d5] text-[#c64f2c]">
              <FiCheck aria-hidden="true" className="size-6" />
            </span>
            <h2 id={TITLE_ID} className={`font-display text-3xl ${INK}`}>
              You’re subscribed
            </h2>
            <p className="text-sm text-[#8a4f3a]">
              Your code{' '}
              <span className={`font-semibold tracking-[0.12em] ${INK}`}>{PROMO.code}</span> for 10%
              off and free shipping is already in your bag.
            </p>
            <Button
              isFullWidth
              size="lg"
              onClick={close}
              className="bg-[#c64f2c]! hover:bg-[#ad431f]!"
            >
              Keep shopping
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="font-display text-xl text-[#d9874f] sm:text-2xl">
              Get 10% Off &amp; Free Shipping
            </p>
            <h2
              id={TITLE_ID}
              className={`font-display mt-3 text-3xl leading-tight sm:text-4xl ${INK}`}
            >
              Subscribe to our Newsletter
            </h2>
            <p className="mt-4 text-[0.9375rem] text-[#8a4f3a]">
              Enter your email to get 10% off and free shipping on your next order
            </p>

            <label htmlFor="newsletter-email" className="sr-only">
              Email
            </label>
            <Input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError('');
              }}
              placeholder="Email"
              hasError={Boolean(error)}
              aria-describedby="newsletter-email-feedback"
              className="mt-6 h-12 border-[#f3a98d] bg-white"
            />
            <p
              id="newsletter-email-feedback"
              aria-live="polite"
              className="text-danger-600 mt-1 min-h-4 text-left text-xs"
            >
              {error}
            </p>
            <Button
              type="submit"
              isFullWidth
              size="lg"
              className="mt-2 bg-[#c64f2c]! shadow-[0_12px_28px_-12px_rgba(223,100,64,0.8)] hover:bg-[#ad431f]!"
            >
              Sign up
            </Button>
          </form>
        )}
      </div>
    </Overlay>
  );
}
