import { useEffect, useRef, useState } from 'react';

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True once a good part of the element has been on screen. It starts true, so the page's HTML carries the
// finished picture (search engines, no JavaScript, less motion); off screen it is then wound back to play on arrival.
export default function useSeen(threshold = 0.45) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    if (calm()) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      el.toggleAttribute('data-waiting', !e.isIntersecting);
      setSeen(e.isIntersecting);
      if (e.isIntersecting) io.disconnect();
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}
