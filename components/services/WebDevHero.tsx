import React from 'react';

const WebDevHero: React.FC = () => {
    return (
        <section className="relative min-h-[55vh] flex flex-col items-center justify-center text-center px-6 pt-36 pb-20 overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-crimson/8 blur-[120px]" />
            </div>

            {/* Icon */}
            <div className="relative mb-6 flex items-center justify-center w-16 h-16 rounded-full border border-crimson/30 bg-crimson/10">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-crimson" aria-hidden="true">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                </svg>
            </div>

            {/* H1 */}
            <h1 className="relative text-5xl md:text-7xl font-bold text-white tracking-tight mb-4">
                Web Development
            </h1>

            {/* Tagline */}
            <p className="relative text-lg md:text-xl font-medium mb-4 text-gradient-crimson-ember">
                Fast, clean code that scales with your business
            </p>

            {/* Subtext */}
            <p className="relative max-w-xl text-white/60 text-base md:text-lg leading-relaxed">
                Modern development that prioritizes performance, maintainability, and your ability to grow. Built right the first time so you are not rebuilding in two years.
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

export default WebDevHero;
