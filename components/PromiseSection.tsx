import React from 'react';

const PromiseSection: React.FC = () => {
    return (
        <section className="relative py-24 bg-surface border-y border-white/5">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
                <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-6">
                    We bring predictability to your dispatch board.
                </h2>
                <div className="text-xl md:text-2xl text-white/70 mb-10 space-y-4">
                    <p>You get <span className="text-crimson font-bold">22 to 40 booked HVAC estimates</span> in 30 days. You see your first results in 7 to 10 days.</p>
                    <p>Your only job is to answer the phone and close the deals. We handle everything else.</p>
                </div>

                {/* CTA pre-frame — outcome framing */}
                <div className="max-w-2xl mx-auto mb-8 space-y-2 text-sm text-white/50 leading-relaxed">
                    <p>The audit is a 30-minute working session — not a discovery call. We analyze your truck count, service area density, and current lead sources to calculate your actual revenue gap.</p>
                    <p>Most owners have never seen this math mapped out. You will. And you'll leave with a specific number, not a vague pitch.</p>
                </div>

                <div className="flex justify-center">
                    <a href="https://calendly.com/tylertejral/hvac-revenue-gap-audit" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson/50">
                        Run My Revenue Gap Audit — Free
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>

                <div className="mt-16 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                    <img
                        src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=2670"
                        alt="Technician walking up to outdoor AC unit"
                        className="w-full h-[400px] object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default PromiseSection;
