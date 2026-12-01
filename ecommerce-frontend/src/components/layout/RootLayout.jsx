import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { EASE_OUT_SOFT } from '@/lib/motion';
import { adPageView } from '@/lib/adTags';
import { useScrollToTopOnNavigate } from '@/hooks/useScrollToTopOnNavigate';
import { CartDrawer } from '@/features/cart';
import { SpinWheelPopup } from '@/features/promo';
import { AnnouncementBar } from './AnnouncementBar';
import { Footer } from './Footer';
import { Header } from './Header';
import { RouteFallback } from './RouteFallback';

const LOOKS = ['green', 'amber'];
const LOOK_KEY = 'sk-look-preview';

/** Reads ?look= and sets <html data-look>, remembering it for the visit. */
function applyLookFromUrl(search) {
  const requested = new URLSearchParams(search).get('look');
  let look;
  try {
    if (requested) {
      if (LOOKS.includes(requested)) sessionStorage.setItem(LOOK_KEY, requested);
      else sessionStorage.removeItem(LOOK_KEY);
    }
    look = sessionStorage.getItem(LOOK_KEY);
  } catch {
    look = LOOKS.includes(requested) ? requested : null;
  }
  if (look) document.documentElement.dataset.look = look;
  else delete document.documentElement.dataset.look;
}

/**
 * Chrome that persists across every route.
 *
 * Suspense sits outside AnimatePresence so the loading skeleton is not itself
 * animated in and out, and the transition is keyed on pathname only — changing
 * a filter rewrites the query string and should not re-animate the page.
 */
export function RootLayout() {
  const { pathname, search } = useLocation();
  useScrollToTopOnNavigate();

  // Color previews for review: ?look=green or ?look=amber recolors the whole
  // site (kept for the visit), ?look=default goes back. No param, no change.
  useEffect(() => {
    applyLookFromUrl(search);
  }, [search]);

  // Ad platforms count page views by route, since the app never reloads.
  useEffect(() => {
    adPageView();
  }, [pathname, search]);

  return (
    <div className="flex min-h-dvh flex-col">
      <AnnouncementBar />
      <Header />

      <main id="main" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.34, ease: EASE_OUT_SOFT } }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.16 } }}
            >
              <Outlet />
            </m.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
      <CartDrawer />
      <SpinWheelPopup />
    </div>
  );
}
