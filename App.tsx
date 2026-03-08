import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import TechStackStrip from './components/TechStackStrip';
import PainSection from './components/PainSection';
import ComparisonTable from './components/ComparisonTable';
import PromiseSection from './components/PromiseSection';
import HowItWorks from './components/HowItWorks';
import HvacMoney from './components/HvacMoney';
import OfferStack from './components/OfferStack';
import ThreeNumbers from './components/ThreeNumbers';
import Pricing from './components/Pricing';
import AuthorityBlock from './components/AuthorityBlock';
import Qualifications from './components/Qualifications';
import Guarantee from './components/Guarantee';
import ProofSection from './components/ProofSection';
import FaqSection from './components/FaqSection';
import MegaCta from './components/MegaCta';
import Footer from './components/Footer';

// Scroll-triggered animation hook
const useScrollAnimation = () => {
  useEffect(() => {
    const attachObserver = () => {
      const elements = document.querySelectorAll('.fade-up');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    };
    const cleanup = attachObserver();
    return cleanup;
  });
};

const HomePage: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  useScrollAnimation();

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(height > 0 ? winScroll / height : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Scroll Progress Bar */}
      <div className="fixed left-0 right-0 top-0 z-[60] h-[2px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-crimson via-ember to-berry origin-left transition-transform duration-75 ease-linear"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Header />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Tech stack credibility strip */}
        <div className="fade-up">
          <TechStackStrip />
        </div>

        {/* 3. Pain — the shoulder season problem */}
        <div className="fade-up">
          <PainSection />
        </div>

        {/* 4. Us vs. Them comparison — sharpen the contrast */}
        <div className="fade-up">
          <ComparisonTable />
        </div>

        {/* 5. Promise — predictability statement */}
        <div className="fade-up">
          <PromiseSection />
        </div>

        {/* 6. How It Works — mechanism with Lead Gen Diagram */}
        <div className="fade-up">
          <HowItWorks />
        </div>

        {/* 7. HVAC Money — industry logic alignment */}
        <div className="fade-up">
          <HvacMoney />
        </div>

        {/* 8. Offer Stack — packages */}
        <div className="fade-up">
          <OfferStack />
        </div>

        {/* 8b. Three Numbers — revenue education carousel */}
        <div className="fade-up">
          <ThreeNumbers />
        </div>

        {/* 9. Pricing */}
        <div className="fade-up">
          <Pricing />
        </div>

        {/* 10. Authority Block — founder credibility before the filter */}
        <div className="fade-up">
          <AuthorityBlock />
        </div>

        {/* 11. Qualifications — the filter */}
        <div className="fade-up">
          <Qualifications />
        </div>

        {/* 12. Guarantee — risk reversal */}
        <div className="fade-up">
          <Guarantee />
        </div>

        {/* 13. Proof — case study + screenshots + testimonial */}
        <div className="fade-up">
          <ProofSection />
        </div>

        {/* 14. FAQ */}
        <div className="fade-up">
          <FaqSection />
        </div>

        {/* 15. Final CTA */}
        <div className="fade-up">
          <MegaCta />
        </div>
      </main>

      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
};

export default App;
