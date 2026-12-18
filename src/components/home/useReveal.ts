import { useEffect } from 'react';

/**
 * Marks [data-reveal] sections as shown once their top has come within the viewport, on load and on scroll.
 * A section skipped past by a fast scroll is shown too, so nothing is left hidden. Without script, or with
 * less motion, they are simply there.
 */
export function useReveal() {
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const limit = window.innerHeight * 0.92;
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])').forEach((el) => {
        if (el.getBoundingClientRect().top < limit) el.setAttribute('data-shown', '');
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    // The page is loaded lazily, so the browser looked for a #section before it existed: go there now.
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    target?.scrollIntoView();
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
