import React from 'react';

const WebDesignHero: React.FC = () => {
    return (
        <section className="relative min-h-[55vh] flex flex-col items-center justify-center text-center px-6 pt-36 pb-20 overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-crimson/8 blur-[120px]" />
            </div>

            {/* Icon */}
            <div className="relative mb-6 flex items-center justify-center w-16 h-16 rounded-full border border-crimson/30 bg-crimson/10">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-crimson">
                    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                </svg>
            </div>

            {/* H1 */}
            <h1 className="relative text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
                Web Design
            </h1>

            {/* Tagline */}
            <p className="relative text-lg md:text-xl font-medium mb-4 text-gradient-crimson-ember">
                Design that converts, not just decorates
            </p>

            {/* Subtext */}
            <p className="relative max-w-xl text-white/60 text-base md:text-lg leading-relaxed">
                Conversion-focused website design that turns visitors into customers. Every layout decision, color choice, and interaction is intentional.
            </p>

            {/* CTA Button */}
            <div className="relative mt-10">
                <a
                    href="#cta"
                    className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-ember shadow-crimson-glow hover:shadow-ember-glow hover:scale-[1.03] active:scale-[0.98]"
                >
                    Start a Project
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default WebDesignHero;
