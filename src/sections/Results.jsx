/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import useSeen, { calm } from '../hooks/useSeen.js';

// Every picture here is drawn from the number it shows: the bar is to scale, there are 100 squares,
// 45 tiles, 11 cars and 4,100 dots. Numbers come from the resume (src/data/profile.js).

const run = (ms, step) => {
  if (calm()) return step(1);
  let id;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    step(1 - (1 - t) ** 3);
    if (t < 1) id = requestAnimationFrame(tick);
  };
  id = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(id);
};

const Count = ({ from, to, go, prefix = '', suffix = '', ms = 1600 }) => {
  const [n, setN] = useState(to); // the HTML carries the real number
  useEffect(() => (go ? run(ms, (t) => setN(Math.round(from + (to - from) * t))) : setN(from)), [go, from, to, ms]);
  const show = (v) => `${prefix}${v.toLocaleString('en-US')}${suffix}`;
  return <><span aria-hidden="true" className="tabular-nums">{show(n)}</span><span className="sr-only">{show(to)}</span></>;
};

const giant = 'display text-[clamp(7rem,25vw,23rem)] leading-[0.8]';
const line = 'text-xl font-medium leading-snug sm:text-3xl';

// The whole width is the old bill. It collapses to what is left of it.
const Bill = () => {
  const [ref, seen] = useSeen();
  return (
    <section ref={ref} className="bg-ink pb-20 pt-20 text-white lg:pb-28 lg:pt-32">
      <div className="wrap lg:flex lg:flex-row-reverse lg:items-end lg:justify-between lg:gap-10">
        <h2 className={`${line} max-w-[24ch] lg:max-w-[19ch]`}>An agency’s automation bill was <s className="decoration-sun decoration-[3px]">$600</s> a month. I moved it to its own server.</h2>
        <p className={`${giant} mt-10 text-sun lg:mt-6`}><Count from={600} to={12} go={seen} prefix="$" /></p>
      </div>
      <div className="mt-12 h-28 bg-white/15 sm:h-40 lg:mt-16" aria-hidden="true">
        <div className="h-full origin-left bg-sun transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ transform: `scaleX(${seen ? 0.02 : 1})` }} />
      </div>
    </section>
  );
};

// 100 bookings: 54 were traced before, 43 more are now (white), 3 still are not.
const Bookings = () => {
  const [ref, seen] = useSeen();
  return (
    <section ref={ref} className="min-w-0 bg-sun px-5 py-20 sm:px-10 lg:py-28">
      <p className="display text-[clamp(6.5rem,17vw,15rem)] leading-[0.8]"><Count from={54} to={97} go={seen} suffix="%" /></p>
      <p className={`${line} mt-8 max-w-[24ch]`}>of bookings now traced back to their source, up from 54%.</p>
      <div className="mt-10 grid grid-cols-10 gap-1.5 sm:gap-2.5" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => {
          const late = i >= 54 && i < 97;
          return (
            <span
              key={i}
              className={`aspect-square rounded-[3px] border-2 border-ink lg:aspect-[4/3] transition-[background-color,transform] duration-300 ${i < 54 ? 'bg-ink' : ''} ${late && seen ? 'bg-white' : ''} ${late && !seen ? 'scale-75' : ''}`}
              style={late ? { transitionDelay: `${(i - 54) * 32}ms` } : undefined}
            />
          );
        })}
      </div>
    </section>
  );
};

// One tile per clinic.
const Spend = () => {
  const [ref, seen] = useSeen();
  return (
    <section ref={ref} className="flex min-w-0 flex-col bg-leedify px-5 py-20 text-white sm:px-10 lg:py-28">
      <p className="display text-[clamp(6.5rem,17vw,15rem)] leading-[0.8]">$2M+</p>
      <p className={`${line} mt-8 max-w-[24ch]`}>in ad spend tracked a year, for 45 clinics on one platform.</p>
      <div className="mt-10 grid flex-1 grid-cols-5 gap-1.5 sm:gap-2.5" aria-hidden="true">
        {Array.from({ length: 45 }, (_, i) => (
          <span
            key={i}
            className={`min-h-9 rounded-[3px] bg-[#8FE3C4] transition-[opacity,transform] duration-500 ease-out ${seen ? '' : 'translate-y-4 opacity-10'}`}
            style={{ transitionDelay: `${((i * 17) % 45) * 26}ms` }}
          />
        ))}
      </div>
    </section>
  );
};

// One parked car per sale. Seen from above, they pull in one after another.
const cars = ['white', 'yellow', 'mint', 'blue'];
const Sales = () => {
  const [ref, seen] = useSeen(0.35);
  return (
    <section ref={ref} id="sales" className="overflow-hidden bg-lot">
      <div className="wrap pb-14 pt-20 lg:flex lg:items-end lg:gap-16 lg:pb-20 lg:pt-28">
        <p className={giant}><Count from={0} to={11} go={seen} /></p>
        <h2 className="mt-8 max-w-[24ch] text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">vehicle sales at the first dealership to run the lead <span className="whitespace-nowrap">follow-up</span> AI I rebuilt in one week at Crowdsnare&nbsp;AI.</h2>
      </div>
      <div className="flex flex-wrap justify-center bg-[#24221D] px-2 pb-10 sm:flex-nowrap sm:px-6 lg:pb-16" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => (
          <div key={i} className="-ml-[3px] w-[16.4%] border-x-[3px] border-t-[3px] border-white/80 px-[2.2%] py-6 sm:w-auto sm:flex-1 sm:px-[1.1%] lg:py-10">
            <div className={`transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${seen ? '' : 'translate-y-[160%] will-change-transform'}`} style={{ transitionDelay: `${i * 110}ms` }}><img src={`/art/car-${cars[(i * 3) % 4]}.webp`} srcSet={`/art/car-${cars[(i * 3) % 4]}-s.webp 135w, /art/car-${cars[(i * 3) % 4]}.webp 270w`} sizes="(min-width: 640px) 7vw, 11vw" alt="" width="270" height="592" loading="lazy" className="w-full drop-shadow-[5px_7px_5px_rgb(0_0_0/0.55)]" /></div>
          </div>
        ))}
      </div>
    </section>
  );
};

// One dot per scored call; the three red ones are the day's worst.
const TOTAL = 4100;
const FLAGGED = [1187, 2304, 3391];
const Calls = () => {
  const [ref, seen] = useSeen(0.3);
  const canvas = useRef(null);
  const progress = useRef(0);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    let grid;
    let drawn = 0;
    // Only the new dots are added while it counts; the first and last picture are drawn whole.
    const draw = (whole) => {
      if (!grid) return;
      const { cols, step, w, h, dpr } = grid;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const shown = Math.floor(TOTAL * progress.current);
      if (whole) { ctx.clearRect(0, 0, w, h); drawn = 0; }
      const dot = (i, r) => {
        ctx.moveTo((i % cols + 0.5) * step + r, (Math.floor(i / cols) + 0.5) * step);
        ctx.arc((i % cols + 0.5) * step, (Math.floor(i / cols) + 0.5) * step, r, 0, 7);
      };
      ctx.fillStyle = '#FFC21A';
      ctx.beginPath();
      for (let i = drawn; i < shown; i++) if (!FLAGGED.includes(i)) dot(i, step * 0.3);
      ctx.fill();
      ctx.fillStyle = '#FF4326';
      ctx.beginPath();
      for (const i of FLAGGED) if (i < shown) dot(i, step * 1.1);
      ctx.fill();
      drawn = shown;
    };
    const fit = () => {
      const w = el.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cols = w < 640 ? 50 : 100;
      const step = w / cols;
      const h = step * Math.ceil(TOTAL / cols);
      el.style.height = `${h}px`;
      el.width = w * dpr;
      el.height = h * dpr;
      grid = { cols, step, w, h, dpr };
      draw(true);
    };
    if (!seen) progress.current = 0;
    fit();
    const ro = new ResizeObserver(() => el.clientWidth !== grid.w && fit());
    ro.observe(el);
    const stop = seen ? run(2200, (t) => { progress.current = t; draw(t === 1); }) : undefined;
    return () => { ro.disconnect(); stop?.(); };
  }, [seen]);

  return (
    <section ref={ref} className="bg-ink py-20 text-white lg:py-32">
      <div className="wrap">
        <p className={`${giant} text-sun max-sm:text-[27vw]`}><Count from={0} to={TOTAL} go={seen} suffix="+" ms={2200} /></p>
        <p className={`${line} mt-10 max-w-[30ch] lg:mt-20`}>sales calls scored by AI. Each day, managers get the <span className="text-[#FF6A50]">3 worst</span>.</p>
        <canvas ref={canvas} className="mt-12 block w-full" aria-hidden="true" />
      </div>
    </section>
  );
};

const Results = () => (
  <div id="results">
    <Bill />
    <div className="grid lg:grid-cols-2"><Bookings /><Spend /></div>
    <Sales />
    <Calls />
  </div>
);

export default Results;
