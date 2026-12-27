/* eslint-disable react/prop-types */
import { receipt } from '../data/profile.js';

// The results, itemised. Every line is a resume bullet (src/data/profile.js).
const Receipt = ({ onOpenCV }) => (
  <div className="receipt">
    <div className="receipt-paper px-4 pb-7 pt-6 lg:pt-16 font-receipt text-[11px] uppercase leading-snug text-ink sm:px-6 sm:text-[13px]">
      <p className="text-center text-base sm:text-[22px]">Work delivered</p>
      <dl className="mt-3 border-t border-dashed border-ink/50 sm:mt-4">
        {receipt.map((r) => (
          <div key={r.label} className="flex items-end justify-between gap-3 border-b border-dashed border-ink/50 py-2 sm:py-3">
            <dt className="max-w-[9.5rem]">{r.label}</dt>
            <dd className="whitespace-nowrap text-right">
              {r.was && <s className="block opacity-60">{r.was}</s>}
              <span className="text-[19px] leading-none sm:text-[26px]">{r.value}</span>
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" onClick={onOpenCV} className="mt-3 block w-full pt-1 text-center uppercase sm:mt-4">
        <span className="barcode block h-7 w-full sm:h-10" aria-hidden="true" />
        <span className="flex min-h-9 items-center justify-center underline underline-offset-4">Full CV</span>
      </button>
    </div>
  </div>
);

export default Receipt;
