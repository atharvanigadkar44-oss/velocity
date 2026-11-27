import { ALL_PHOTO_CREDITS } from '../data/images';
import { SERVICES } from '../data/services';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#111315] border-t border-[rgba(255,255,255,0.10)] pt-16 pb-28 md:pb-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-[rgba(255,255,255,0.10)]">
          <div className="md:col-span-5">
            <div className="font-display-heading text-[24px] tracking-[0.14em] text-[#F5F2EC] mb-4">
              VELOCITY AUTO STUDIO
            </div>
            <p className="max-w-[400px] text-[16px] leading-[1.6] text-[#A5A5A0]">
              Precision automotive detailing, optical paint protection film, multi-layer ceramic sealing, and tailored vehicle preservation.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#C6A878] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 list-none p-0 m-0 text-[15px]">
              <li>
                <a href="#home" className="text-[#A5A5A0] hover:text-[#F5F2EC] no-underline">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#A5A5A0] hover:text-[#F5F2EC] no-underline">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="text-[#A5A5A0] hover:text-[#F5F2EC] no-underline">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#A5A5A0] hover:text-[#F5F2EC] no-underline">
                  About
                </a>
              </li>
              <li>
                <a href="#booking" className="text-[#A5A5A0] hover:text-[#F5F2EC] no-underline">
                  Booking
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#C6A878] mb-4">
              Services
            </h3>
            <ul className="space-y-2 list-none p-0 m-0 text-[15px]">
              {SERVICES.map(s => (
                <li key={s.id}>
                  <a href="#services" className="text-[#A5A5A0] hover:text-[#F5F2EC] no-underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#C6A878] mb-4">
              Studio Contact
            </h3>
            <ul className="space-y-3 list-none p-0 m-0 font-mono-data text-[14px] text-[#A5A5A0]">
              <li>
                <a href="tel:+910000000000" className="text-[#F5F2EC] hover:text-[#C6A878] no-underline">
                  +91 00000 00000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@velocityautostudio.example"
                  className="text-[#F5F2EC] hover:text-[#C6A878] no-underline break-all"
                >
                  hello@velocityautostudio.example
                </a>
              </li>
              <li>Bay 01 to 04, Studio Address Placeholder, City 000000</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between font-mono-data text-[14px] text-[#A5A5A0]">
          <p className="m-0">
            Copyright 2026 Velocity Auto Studio. Sample template values marked for replacement.
          </p>
          <details className="group">
            <summary className="cursor-pointer text-[#C6A878] hover:text-[#F5F2EC] list-none">
              Photography credits ({ALL_PHOTO_CREDITS.length} Unsplash sources)
            </summary>
            <div className="mt-3 max-w-[680px] border border-[rgba(255,255,255,0.10)] bg-[#090A0B] p-4 text-[14px] leading-relaxed text-[#A5A5A0]">
              Photography via Unsplash CDN ({ALL_PHOTO_CREDITS.length} unique images including Joshua Koblin, Laurent Perren, Olav Tvedt, and contributing Unsplash photographers). Replace URLs and credits in src/data/images.ts with commissioned studio photography before launch.
            </div>
          </details>
        </div>
      </div>
    </footer>
  );
}
