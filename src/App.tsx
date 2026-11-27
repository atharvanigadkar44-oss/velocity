import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarquesBand from './components/MarquesBand';
import BrandIntro from './components/BrandIntro';
import MobileBar from './components/MobileBar';

gsap.registerPlugin(ScrollTrigger);

const Services = lazy(() => import('./components/Services'));
const BeforeAfterSection = lazy(() => import('./components/BeforeAfterSection'));
const ShowroomSection = lazy(() => import('./components/ShowroomSection'));
const WorkGallery = lazy(() => import('./components/WorkGallery'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const StatsSection = lazy(() => import('./components/StatsSection'));
const StudioScheduleSection = lazy(() => import('./components/StudioScheduleSection'));
const PricingSection = lazy(() => import('./components/PricingSection'));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection'));
const BookingSection = lazy(() => import('./components/BookingSection'));
const Footer = lazy(() => import('./components/Footer'));

function SectionFallback({ minHeight = '360px' }: { minHeight?: string }) {
  return <div aria-hidden="true" className="w-full bg-[#090A0B]" style={{ minHeight }} />;
}

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleRefreshTriggers = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#090A0B] text-[#F5F2EC]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onMediaReady={handleRefreshTriggers} />
        <MarquesBand />
        <BrandIntro />

        <Suspense fallback={<SectionFallback minHeight="520px" />}>
          <Services onSelectService={setSelectedService} />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="520px" />}>
          <BeforeAfterSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="560px" />}>
          <ShowroomSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="840px" />}>
          <WorkGallery />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="420px" />}>
          <WhyChooseUs />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="240px" />}>
          <StatsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="440px" />}>
          <StudioScheduleSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="580px" />}>
          <PricingSection onSelectPackage={setSelectedService} />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="320px" />}>
          <TestimonialsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback minHeight="540px" />}>
          <BookingSection selectedService={selectedService} />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback minHeight="240px" />}>
        <Footer />
      </Suspense>

      <MobileBar />
    </div>
  );
}
