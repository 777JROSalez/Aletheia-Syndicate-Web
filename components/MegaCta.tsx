import React, { useEffect } from 'react';

const MegaCta: React.FC = () => {

  useEffect(() => {
    // Load Calendly script explicitly if needed, but adding via code is okay too.
    // The instructions said to use script src provided.
    // We can inject it if not already present.
    const scriptId = 'calendly-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="relative py-24 bg-background">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-6">
          Your dispatch board should not be empty this week.
        </h2>
        <p className="text-xl text-white/70 mb-10">
          Let's look at the math for your specific service area in Houston.
        </p>

        <div className="flex justify-center mb-12">
          <a href="https://calendly.com/tylertejral/hvac-revenue-gap-audit" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson/50">
            Book Your Free 30-Minute HVAC Revenue Gap Audit
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Calendly Inline Widget */}
        <div className="w-full bg-white rounded-2xl overflow-hidden shadow-2xl relative">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
            style={{ minWidth: '320px', height: '700px' }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default MegaCta;
