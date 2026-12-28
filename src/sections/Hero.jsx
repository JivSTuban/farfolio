/* eslint-disable react/prop-types */
import Receipt from '../components/Receipt.jsx';

// The first screen has one set of pictures per layout; the other layout's set is never downloaded.
const NOTHING = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const Shot = ({ only, ...img }) => (
  <picture>
    <source media={only === 'phone' ? '(min-width: 1024px)' : '(max-width: 1023.98px)'} srcSet={NOTHING} />
    <img {...img} />
  </picture>
);

const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-sun lg:h-[max(100svh,48rem)] lg:max-h-[64rem]">
    <div className="wrap relative lg:h-full">
      <div className="relative z-20 pt-24 sm:pt-32">
        {/* The headline and its line are there at once; only what follows moves in. */}
        <h1 className="display text-[clamp(2.9rem,6.6vw,6.5rem)] sm:max-lg:text-7xl">
          <span className="block">I build the AI.</span>
          <span className="block">Then I keep<br className="sm:hidden" /> it running.</span>
        </h1>
        <p className="mt-4 max-w-[34rem] text-lg font-medium leading-snug sm:mt-6 sm:text-xl">
          Agents, automation and full products for clinics, car dealers and real estate.
        </p>
        <div className="rise mt-5 flex gap-3 sm:mt-7" style={{ '--d': '0.22s' }}>
          <a href="#contact" className="btn bg-ink text-white">Start a project</a>
          <a href="#work" className="btn border-2 border-ink">See the work</a>
        </div>
      </div>

      {/* The work itself, on the first screen. */}
      <a href="#leedify" aria-label="Leedify, see the project" className="rise absolute -bottom-36 left-10 z-10 hidden w-[min(50vw,46rem)] lg:block" style={{ '--d': '0.3s' }}>
        <Shot only="desktop" src="/work/leedify.webp" srcSet="/work/leedify-s.webp 960w, /work/leedify.webp 1920w" sizes="50vw" width="1920" height="1200" alt="Leedify home page: Speed to lead and database reactivation" className="screen" />
      </a>
      <a href="#stockfomo" aria-label="Stock FOMO, see the project" className="rise absolute -bottom-16 left-[46%] hidden w-[min(46vw,42rem)] lg:block" style={{ '--d': '0.4s' }}>
        <Shot only="desktop" src="/work/stockfomo.webp" srcSet="/work/stockfomo-s.webp 960w, /work/stockfomo.webp 1800w" sizes="46vw" width="1800" height="1125" alt="Stock FOMO app: insider buys grouped by company" className="screen" />
      </a>

      <div className="mt-8 flex items-start justify-between gap-4 pb-12 sm:justify-start sm:gap-16 lg:m-0 lg:block lg:p-0">
        <div className="relative w-[42%] max-w-[17rem] lg:hidden">
          <a href="#leedify" aria-label="Leedify, see the project" className="rise block" style={{ '--d': '0.3s' }}>
            <Shot only="phone" src="/work/leedify-phone.webp" srcSet="/work/leedify-phone-s.webp 400w, /work/leedify-phone-m.webp 540w, /work/leedify-phone.webp 780w" sizes="min(40vw, 17rem)" fetchpriority="high" width="780" height="1688" alt="Leedify on a phone" className="phone border-4" />
          </a>
          <a href="#stockfomo" aria-label="Stock FOMO, see the project" className="rise absolute left-0 top-[calc(100%+1rem)] block" style={{ '--d': '0.4s' }}>
            <Shot only="phone" src="/work/stockfomo-phone.webp" srcSet="/work/stockfomo-phone-s.webp 400w, /work/stockfomo-phone-m.webp 540w, /work/stockfomo-phone.webp 640w" sizes="min(40vw, 17rem)" fetchpriority="low" width="640" height="1385" alt="Stock FOMO on a phone" className="phone border-4" />
          </a>
        </div>
        <div className="w-[12rem] sm:w-[19rem] lg:absolute lg:right-10 lg:top-0 lg:z-20">
          <div className="h-2 rounded-full bg-ink lg:hidden" />
          <div className="slot -mt-1 px-2 lg:m-0 lg:p-0"><Receipt /></div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
