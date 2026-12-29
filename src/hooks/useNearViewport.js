import { useEffect, useState } from 'react';

// True once the element comes within `margin` of the viewport, then stays true.
// Below-the-fold 3D canvases mount only then, so their models are not part of the first load.
const useNearViewport = (ref, margin = '400px') => {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (near || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: margin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, margin, near]);

  return near;
};

export default useNearViewport;
