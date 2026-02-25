import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-out ${isScrolled ? 'pt-3 px-4 md:px-6' : 'pt-6 px-4 md:px-6'
        }`}
    >
      <nav
        className={`mx-auto flex items-center justify-between rounded-full border transition-all duration-500 max-w-7xl px-6 py-3 ${isScrolled
          ? 'border-white/8 bg-black/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'border-transparent bg-transparent'
          }`}
      >
        {/* Logo Lockup */}
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3 font-serif font-bold tracking-tight text-xl select-none group">
          <img src="/crest-logo.png" alt="Aletheia Syndicate Crest" className="h-8 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="text-white text-lg tracking-wide">ALETHEIA</span>
            <span className="text-gold/80 text-[10px] tracking-[0.2em] font-sans uppercase">Syndicate</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <button onClick={() => handleScrollTo('problem')} className="relative px-4 py-2 text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white group">
            Problem
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-crimson transition-all duration-300 group-hover:w-4/5" />
          </button>

          <button onClick={() => handleScrollTo('how-it-works')} className="relative px-4 py-2 text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white group">
            How It Works
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-crimson transition-all duration-300 group-hover:w-4/5" />
          </button>

          <button onClick={() => handleScrollTo('pricing')} className="relative px-4 py-2 text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white group">
            Pricing
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-crimson transition-all duration-300 group-hover:w-4/5" />
          </button>

          <button onClick={() => handleScrollTo('faq')} className="relative px-4 py-2 text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white group">
            FAQ
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-crimson transition-all duration-300 group-hover:w-4/5" />
          </button>
        </div>

        {/* Desktop CTA */}
        <a
          href="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson-dark"
        >
          Book Your Free 30-Minute HVAC Revenue Gap Audit
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:bg-white/5 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="4" x2="20" y1="7" y2="7" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="14" y1="17" y2="17" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-2 rounded-2xl border border-white/8 bg-black/90 backdrop-blur-xl p-4 space-y-1">
          <button onClick={() => handleScrollTo('problem')} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all">
            Problem
          </button>

          <button onClick={() => handleScrollTo('how-it-works')} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all">
            How It Works
          </button>

          <button onClick={() => handleScrollTo('pricing')} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all">
            Pricing
          </button>

          <button onClick={() => handleScrollTo('faq')} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all">
            FAQ
          </button>

          <div className="pt-2">
            <a
              href="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex justify-center rounded-full bg-crimson py-3 text-sm font-semibold text-white hover:bg-crimson-dark transition-colors shadow-crimson-glow border border-crimson-dark"
            >
              Book Your Free 30-Minute HVAC Revenue Gap Audit
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
