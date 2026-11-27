import { Phone } from 'lucide-react';

export default function MobileBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-[#090A0B] border-t border-[rgba(255,255,255,0.12)] px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick studio actions"
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href="#booking"
          className="btn-ember min-h-[44px] py-3 px-4 text-center text-[14px]"
        >
          Book
        </a>
        <a
          href="tel:+910000000000"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[rgba(255,255,255,0.22)] bg-[#17191B] px-4 py-3 font-sans text-[14px] font-semibold uppercase tracking-[0.1em] text-[#F5F2EC] no-underline hover:border-[#C6A878]"
        >
          <Phone size={16} aria-hidden="true" />
          Call
        </a>
      </div>
    </div>
  );
}
