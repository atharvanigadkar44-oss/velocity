import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Magnet from './react-bits/Magnet';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      toggleBtnRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[72px] transition-colors duration-300 ${
          scrolled
            ? 'bg-[#090A0B] border-b border-[rgba(255,255,255,0.10)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-4 md:px-8">
          <a
            href="#home"
            className="font-display-heading text-[22px] tracking-[0.14em] text-[#F5F2EC] whitespace-nowrap shrink-0 no-underline"
          >
            VELOCITY
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:block">
              <Magnet padding={48} magnetStrength={4} maxOffset={8}>
                <a href="#booking" className="btn-ember">
                  Book Appointment
                </a>
              </Magnet>
            </div>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              className="lg:hidden inline-flex h-[44px] w-[44px] items-center justify-center border border-[rgba(255,255,255,0.18)] bg-[#090A0B] text-[#F5F2EC] cursor-pointer"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090A0B] p-6"
          >
            <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.10)] pb-4">
              <span className="font-display-heading text-[22px] tracking-[0.14em] text-[#F5F2EC]">
                VELOCITY
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[rgba(255,255,255,0.18)] bg-[#111315] text-[#F5F2EC] cursor-pointer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex flex-col gap-2 my-auto py-8">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display-heading text-[32px] py-3 border-b border-[rgba(255,255,255,0.10)] text-[#F5F2EC] hover:text-[#C6A878] no-underline transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.10)]">
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="btn-ember w-full text-center"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
