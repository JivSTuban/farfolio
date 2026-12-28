/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import useSeen from '../hooks/useSeen.js';
import { work } from '../constants/index.js';

// Plays only while on screen, and never when the visitor asked for less motion.
const Recording = ({ src, poster, label }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const video = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.25 });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} aria-label={label} width="1120" height="1080" muted loop playsInline preload="none" className="screen w-full" />;
};

// One dot per team; the yellow one is his.
const TEAMS = 196;
const HIS = 92;

const Win = () => {
  const [ref, seen] = useSeen(0.35);
  return (
    <section id="win" className="overflow-hidden bg-gassure text-white">
      <div className="wrap grid gap-14 py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-28">
        <div ref={ref} className="min-w-0">
          <h2>
            <span className="display block text-[clamp(9rem,27vw,24rem)] leading-[0.75] text-sun">1st</span>
            <span className="mt-8 block max-w-[20ch] text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">of 196 teams at the GCash ImaGnation 2025 hackathon.</span>
          </h2>
          <div className="mt-10 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 sm:grid-cols-[repeat(28,minmax(0,1fr))] sm:gap-2" aria-hidden="true">
            {Array.from({ length: TEAMS }, (_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-full transition-[transform,opacity] duration-700 ease-out ${i === HIS ? `relative z-10 bg-sun ${seen ? 'scale-[2.1]' : ''}` : `bg-white ${seen ? 'scale-75 opacity-40' : ''}`}`}
                style={{ transitionDelay: i === HIS ? '500ms' : `${(i % 28) * 14}ms` }}
              />
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-col justify-end">
          <Recording src="/work/gassure.mp4" poster="/work/gassure.webp" label="GAssure prototype: a buyer and a seller complete an escrow payment on two phones" />
          <h3 className="display mt-8 text-4xl sm:text-5xl">{work.gassure.name}</h3>
          <p className="mt-3 max-w-[32rem] text-xl font-medium leading-snug">{work.gassure.line}</p>
        </div>
      </div>
    </section>
  );
};

export default Win;
