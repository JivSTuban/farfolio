/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import { work } from '../constants/index.js';

const Copy = ({ p, className = '', button = 'bg-white text-ink', size = 'text-[clamp(3rem,8vw,7.5rem)]' }) => (
  <div className={className}>
    <h2 className={`display ${size}`}>{p.name}</h2>
    <p className="mt-5 max-w-[32rem] text-xl font-medium leading-snug sm:text-2xl">{p.line}</p>
    {p.detail && <p className="mt-4 max-w-[32rem] text-lg leading-snug opacity-80">{p.detail}</p>}
    {p.href && <a href={p.href} target="_blank" rel="noopener noreferrer" className={`btn mt-7 ${button}`}>{p.cta}</a>}
  </div>
);

// Real call from the SDK's README, not a mock-up.
const code = `const client = new KnowledgeBaseClient({
  baseUrl: process.env.NEXT_PUBLIC_API_URL!,
});

await client.train({
  agentId: 'support-bot',
  files: [file1, file2],
  urls: ['https://docs.example.com'],
});

const stream = await client.streamQuery({
  agentId: 'support-bot',
  query: 'How do I get started?',
});`;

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

const Work = () => (
  <div id="work">
    <section id="leedify" className="bg-leedify text-white">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-32">
        <div>
          <Copy p={work.leedify} />
          <dl className="mt-12 flex gap-10 border-t border-white/25 pt-6">
            <div><dt className="text-base opacity-80">Lead details right, on 30 test chats</dt><dd className="display mt-2 text-5xl sm:text-6xl">98%</dd></div>
            <div><dt className="text-base opacity-80">Typical reply time of the model</dt><dd className="display mt-2 text-5xl sm:text-6xl">0.4s</dd></div>
          </dl>
        </div>
        <img src="/work/leedify-chat.webp" width="1080" height="1423" loading="lazy" alt="Sample Leedify conversation in Tagalog that ends with a viewing booked for Saturday, 10:00 AM" className="lift mx-auto w-full max-w-[34rem] rounded-[6.7%/5.1%] shadow-[18px_28px_56px_-12px_rgb(0_0_0/0.5)]" />
      </div>
    </section>

    <section id="stockfomo" className="overflow-hidden bg-stockfomo text-[#F0ECE4]">
      <div className="wrap pt-20 lg:pt-32">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <h2 className="display text-[clamp(3rem,10vw,9.5rem)]">{work.stockfomo.name}</h2>
          <div className="mt-5 lg:mb-4 lg:max-w-[26rem]">
            <p className="text-xl font-medium leading-snug sm:text-2xl">{work.stockfomo.line}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-[34rem] text-lg leading-snug opacity-80">{work.stockfomo.detail}</p>
          <a href={work.stockfomo.href} target="_blank" rel="noopener noreferrer" className="btn bg-white text-ink">{work.stockfomo.cta}</a>
        </div>
        <div className="relative mt-12 lg:mt-16">
          <img src="/work/stockfomo.webp" srcSet="/work/stockfomo-s.webp 960w, /work/stockfomo.webp 1800w" sizes="(min-width: 1024px) 80vw, 160vw" width="1800" height="1125" loading="lazy" alt="Stock FOMO Insiders page: companies whose own officers bought shares, with amounts and filing dates" className="screen lift hidden w-[86%] rounded-b-none sm:block" />
          <img src="/work/stockfomo-phone.webp" width="640" height="1385" loading="lazy" alt="Stock FOMO on a phone" className="phone lift mx-auto -mb-24 w-[78%] sm:absolute sm:-bottom-24 sm:right-0 sm:mb-0 sm:w-[24%]" />
        </div>
      </div>
    </section>

    <section id="austin" className="bg-austin">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-16 lg:py-32">
        <Copy p={work.austin} button="bg-ink text-white" size="text-[clamp(3rem,5.6vw,5.5rem)]" />
        <div className="relative lg:-mr-24">
          <img src="/work/austin.webp" srcSet="/work/austin-s.webp 960w, /work/austin.webp 1920w" sizes="(min-width: 1024px) 60vw, 92vw" width="1920" height="1200" loading="lazy" alt="Austin McClain home page over the Columbus skyline" className="screen lift" />
          <img src="/work/austin-phone.webp" width="780" height="1688" loading="lazy" alt="The same page on a phone" className="phone lift absolute -bottom-10 left-4 w-[24%] rounded-[1rem] border-4 sm:-left-8 sm:w-[19%] sm:rounded-[1.75rem] sm:border-[6px]" />
        </div>
      </div>
    </section>

    <div className="grid lg:grid-cols-2">
      <section id="gassure" className="flex min-w-0 flex-col bg-gassure text-[#06225C]">
        <Copy p={work.gassure} size="text-[clamp(2.75rem,5vw,4.75rem)]" className="px-5 pt-20 sm:px-10 lg:pt-28" />
        <div className="mt-auto px-5 pb-10 pt-10 sm:px-10"><Recording src="/work/gassure.mp4" poster="/work/gassure.webp" label="GAssure prototype: a buyer and a seller complete an escrow payment on two phones" /></div>
      </section>
      <section id="sdk" className="flex min-w-0 flex-col bg-sdk text-white">
        <Copy p={work.sdk} size="text-[clamp(2.75rem,5vw,4.75rem)]" className="px-5 pt-20 sm:px-10 lg:pt-28" />
        <pre tabIndex={0} aria-label="Code example" className="mt-auto overflow-x-auto px-5 pb-16 pt-14 font-receipt text-xs leading-relaxed text-[#9FE0C8] sm:px-10 sm:text-base lg:text-lg">{code}</pre>
      </section>
    </div>
  </div>
);

export default Work;
