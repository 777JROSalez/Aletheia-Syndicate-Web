import React from 'react';

const SaasHero: React.FC = () => {
    return (
        <section className="relative min-h-[55vh] flex flex-col items-center justify-center text-center px-6 pt-36 pb-20 overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-crimson/8 blur-[120px]" />
            </div>

            {/* Icon */}
            <div className="relative mb-6 flex items-center justify-center w-16 h-16 rounded-full border border-crimson/30 bg-crimson/10">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-crimson" aria-hidden="true">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
            </div>

            {/* H1 */}
            <h1 className="relative text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
                SaaS Creation
            </h1>

            {/* Tagline */}
            <p className="relative text-lg md:text-xl font-medium mb-4 text-gradient-crimson-ember">
                Your software idea, built and launched
            </p>

            {/* Subtext */}
            <p className="relative max-w-xl text-white/60 text-base md:text-lg leading-relaxed">
                Full-service development for software-as-a-service products. From idea and architecture through launch and iteration.
            </p>

            {/* CTA Button */}
            <div className="relative mt-10">
                <a
                    href="#cta"
                    className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-ember shadow-crimson-glow hover:shadow-ember-glow hover:scale-[1.03] active:scale-[0.98]"
                >
                    Start a Project
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default SaasHero;
