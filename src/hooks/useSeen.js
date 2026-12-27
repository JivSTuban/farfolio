import { useEffect, useRef, useState } from 'react';

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True once a good part of the element has been on screen. True at once when the visitor wants less motion.
export default function useSeen(threshold = 0.45) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(calm);
  useEffect(() => {
    if (seen) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}
