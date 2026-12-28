/* eslint-disable react/prop-types */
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
        <img src="/work/leedify-chat.webp" srcSet="/work/leedify-chat-s.webp 720w, /work/leedify-chat.webp 1080w" sizes="(min-width: 620px) 34rem, 92vw" width="1080" height="1423" loading="lazy" alt="Sample Leedify conversation in Tagalog that ends with a viewing booked for Saturday, 10:00 AM" className="lift mx-auto w-full max-w-[34rem] rounded-[6.7%/5.1%] shadow-[18px_28px_56px_-12px_rgb(0_0_0/0.5)]" />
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
          <img src="/work/stockfomo-phone.webp" srcSet="/work/stockfomo-phone-s.webp 400w, /work/stockfomo-phone.webp 640w" sizes="(min-width: 640px) 22vw, 72vw" width="640" height="1385" loading="lazy" alt="Stock FOMO on a phone" className="phone lift mx-auto -mb-24 w-[78%] sm:absolute sm:-bottom-24 sm:right-0 sm:mb-0 sm:w-[24%]" />
        </div>
      </div>
    </section>

    <section id="autoapply" className="overflow-hidden bg-autoapply text-[#1D2417]">
      <div className="wrap pt-20 lg:pt-32">
        <div className="lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <h2 className="display text-[clamp(3rem,8.6vw,8rem)]">{work.autoapply.name}</h2>
          <div className="mt-5 lg:mb-3">
            <p className="text-xl font-medium leading-snug sm:text-2xl">{work.autoapply.line}</p>
            <p className="mt-4 text-lg leading-snug opacity-80">{work.autoapply.detail}</p>
            <a href={work.autoapply.href} target="_blank" rel="noopener noreferrer" className="btn mt-7 bg-ink text-white">{work.autoapply.cta}</a>
          </div>
        </div>
        <img src="/work/autoapply.webp" srcSet="/work/autoapply-s.webp 960w, /work/autoapply.webp 1920w" sizes="90vw" width="1920" height="1200" loading="lazy" alt="Autonomous Apply home page: Applications keep going while you are away" className="screen lift mt-16 hidden rounded-b-none sm:block" />
        <img src="/work/autoapply-phone.webp" srcSet="/work/autoapply-phone-s.webp 400w, /work/autoapply-phone.webp 780w" sizes="72vw" width="780" height="1688" loading="lazy" alt="Autonomous Apply on a phone" className="phone lift mx-auto -mb-24 mt-12 w-[78%] sm:hidden" />
      </div>
    </section>

    <section id="austin" className="bg-austin">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-16 lg:py-32">
        <Copy p={work.austin} button="bg-ink text-white" size="text-[clamp(3rem,5.6vw,5.5rem)]" />
        <div className="relative lg:-mr-24">
          <img src="/work/austin.webp" srcSet="/work/austin-s.webp 960w, /work/austin.webp 1920w" sizes="(min-width: 1024px) 60vw, 92vw" width="1920" height="1200" loading="lazy" alt="Austin McClain home page over the Columbus skyline" className="screen lift" />
          <img src="/work/austin-phone.webp" srcSet="/work/austin-phone-s.webp 400w, /work/austin-phone.webp 780w" sizes="(min-width: 640px) 13vw, 23vw" width="780" height="1688" loading="lazy" alt="The same page on a phone" className="phone lift absolute -bottom-10 left-4 w-[24%] rounded-[1rem] border-4 sm:-left-8 sm:w-[19%] sm:rounded-[1.75rem] sm:border-[6px]" />
        </div>
      </div>
    </section>

    <section id="keilah" className="bg-keilah text-[#3D1420]">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1.9fr_1fr] lg:items-center lg:gap-16 lg:py-32">
        <Copy p={work.keilah} button="bg-ink text-white" size="text-[clamp(3rem,5.6vw,5.5rem)]" className="lg:order-last" />
        <div className="relative lg:-ml-24">
          <img src="/work/keilah.webp" srcSet="/work/keilah-s.webp 960w, /work/keilah.webp 1920w" sizes="(min-width: 1024px) 60vw, 92vw" width="1920" height="1200" loading="lazy" alt="Keilah’s Cakes and Pastries home page: Crafting Sweet Moments" className="screen lift" />
          <img src="/work/keilah-phone.webp" srcSet="/work/keilah-phone-s.webp 400w, /work/keilah-phone.webp 780w" sizes="(min-width: 640px) 13vw, 23vw" width="780" height="1688" loading="lazy" alt="The same page on a phone" className="phone lift absolute -bottom-10 right-4 w-[24%] rounded-[1rem] border-4 sm:-right-8 sm:w-[19%] sm:rounded-[1.75rem] sm:border-[6px]" />
        </div>
      </div>
    </section>

    <div className="grid lg:grid-cols-2">
      <section id="weewoo" className="flex min-w-0 flex-col overflow-hidden bg-weewoo">
        <Copy p={work.weewoo} size="text-[clamp(2.75rem,5vw,4.75rem)]" className="px-5 pt-20 sm:px-10 lg:pt-28" />
        <div className="mt-auto flex items-start justify-center gap-5 px-5 pt-14 sm:gap-8 sm:px-10">
          <img src="/work/weewoo-map.webp" width="430" height="932" loading="lazy" alt="weewoo map: Sam is 540 m away in Cebu City" className="phone lift -mb-28 w-[46%] max-w-[17rem]" />
          <img src="/work/weewoo-chat.webp" width="430" height="690" loading="lazy" alt="weewoo chat: leaving work now, ok, I will start cooking" className="phone lift -mb-6 mt-8 sm:-mb-16 sm:mt-12 w-[46%] max-w-[17rem]" />
        </div>
      </section>
      <section id="sdk" className="flex min-w-0 flex-col bg-sdk text-white">
        <Copy p={work.sdk} size="text-[clamp(2.75rem,5vw,4.75rem)]" className="px-5 pt-20 sm:px-10 lg:pt-28" />
        <pre tabIndex={0} aria-label="Code example" className="mt-auto overflow-x-auto px-5 pb-16 pt-14 font-receipt text-xs leading-relaxed text-[#9FE0C8] sm:px-10 sm:text-base lg:text-lg">{code}</pre>
      </section>
    </div>
  </div>
);

export default Work;
