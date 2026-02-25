import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import PromiseSection from './components/PromiseSection';
import HowItWorks from './components/HowItWorks';
import HvacMoney from './components/HvacMoney';
import OfferStack from './components/OfferStack';
import Pricing from './components/Pricing';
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
        <Hero />

        <div className="fade-up">
          <PainSection />
        </div>

        <div className="fade-up">
          <PromiseSection />
        </div>

        <div className="fade-up">
          <HowItWorks />
        </div>

        <div className="fade-up">
          <HvacMoney />
        </div>

        <div className="fade-up">
          <OfferStack />
        </div>

        <div className="fade-up">
          <Pricing />
        </div>

        <div className="fade-up">
          <Qualifications />
        </div>

        <div className="fade-up">
          <Guarantee />
        </div>

        <div className="fade-up">
          <ProofSection />
        </div>

        <div className="fade-up">
          <FaqSection />
        </div>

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
