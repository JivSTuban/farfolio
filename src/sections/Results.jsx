/* eslint-disable react/prop-types */
// Bars are drawn to scale: $12 really is 2% of $600.
const Bar = ({ value, width, strong }) => (
  <div className="flex items-center gap-4">
    <div className="h-14 flex-1 sm:h-24">
      <div className={`fill h-full ${strong ? 'bg-sun' : 'bg-white/20'}`} style={{ width: `${width}%` }} />
    </div>
    <span className={`display w-[5.5rem] shrink-0 text-right text-4xl sm:w-44 sm:text-7xl ${strong ? 'text-sun' : 'text-white/60'}`}>{value}</span>
  </div>
);

const Pair = ({ title, detail, before, after }) => (
  <div className="border-t border-white/20 pt-8">
    <h3 className="text-2xl font-semibold tracking-tight sm:text-4xl">{title}</h3>
    <p className="mt-2 max-w-[38rem] text-lg leading-snug text-white/75">{detail}</p>
    <div className="mt-6 space-y-2"><Bar {...before} /><Bar {...after} strong /></div>
  </div>
);

const Results = () => (
  <section id="results" className="bg-ink text-white">
    <div className="wrap py-20 lg:py-32">
      <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Before and after</h2>
      <div className="mt-14 space-y-16 lg:mt-20">
        <Pair
          title="The automation bill, per month"
          detail="Moved an agency’s Make.com workflows to n8n on its own server."
          before={{ value: '$600', width: 100 }}
          after={{ value: '$12', width: 2 }}
        />
        <Pair
          title="Bookings traced back to their source"
          detail="On the platform that tracks $2M+ a year in ad spend across 45 clinics."
          before={{ value: '54%', width: 54 }}
          after={{ value: '97%', width: 97 }}
        />
        <div className="border-t border-white/20 pt-8 lg:flex lg:items-end lg:justify-between lg:gap-16">
          <p className="display text-[clamp(5.5rem,20vw,18rem)] text-sun">4,100+</p>
          <p className="mt-4 max-w-[24rem] text-2xl font-medium leading-snug lg:mb-10">sales calls scored by AI. Managers get the 3 worst ones each day.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Results;
