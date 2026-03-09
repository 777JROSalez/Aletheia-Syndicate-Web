import React, { useEffect, useRef, useState } from 'react';

const TAGS = ['Houston Based', 'Lead Systems', 'Automated Pipeline'];

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen overflow-hidden flex items-center">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% -10%, rgba(151,101,192,0.15) 0%, transparent 60%)`
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl relative pt-32 pb-24">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <div
            className="space-y-8 transition-all duration-700 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(40px)'
            }}
          >
            <div className="inline-block rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-sm font-medium text-white/80">
              If you clicked from our email, you are in the right place. Here is exactly what we do and why we reached out.
            </div>

            <p className="text-gold text-sm font-bold uppercase tracking-[0.15em] mb-3">
              Aletheia Syndicate &mdash; Houston HVAC Lead Systems
            </p>

            <h1 className="text-5xl md:text-6xl font-serif font-extrabold tracking-tight leading-[1.08] text-white relative">
              Add 22 to 40 Booked<br />
              <span className="text-gradient-crimson">HVAC Estimates</span><br />
              a Month in Houston.<br />
              <span className="text-gradient-amethyst italic">Guaranteed.</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed">
              We put 22 to 40 booked HVAC estimates on your calendar every month — exclusive to your Houston service area, on a math-backed guarantee. We handle the outreach, follow-up, and booking. You show up and close.
            </p>

            {/* CTA pre-frame — diagnostic framing */}
            <div className="text-sm text-white/50 leading-relaxed space-y-1">
              <p>In 30 minutes, we map your service area, look at your current lead flow, and run the numbers on what this system produces for your trucks.</p>
              <p>You leave with a revenue-gap map and a clear deployment path — whether we work together or not.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://calendly.com/tylertejral/hvac-revenue-gap-audit" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson/50">
                Get My Free Revenue Gap Audit
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          <div
            className="relative hidden lg:flex items-center justify-center transition-all duration-1000 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0) scale(1)' : 'translateY(60px) scale(0.95)'
            }}
          >
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-amethyst/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)] border border-white/5 ring-1 ring-gold/20">
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=2669"
                alt="HVAC technician truck parked in a Houston neighborhood"
                className="w-full h-[500px] object-cover mix-blend-luminosity opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/30 to-transparent flex flex-col justify-end p-8">
                <div className="text-white border-l-2 border-gold pl-4">
                  <p className="font-serif font-bold text-xl">March shoulder-season is here.</p>
                  <p className="text-sm text-gold/80 uppercase tracking-widest mt-1">Idle trucks can mean thousands in missed revenue each week.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
