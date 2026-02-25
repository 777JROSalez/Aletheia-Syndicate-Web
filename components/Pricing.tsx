import React from 'react';

const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="relative py-24 bg-surface border-t border-white/5">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
                <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">
                    No hidden fees.<br />
                    <span className="text-white/70">Straightforward operator pricing.</span>
                </h2>

                <div className="mt-12 bg-surface-elevated/40 backdrop-blur-xl border border-white/5 ring-1 ring-white/5 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden text-left hover:bg-surface-elevated/50 transition-colors">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-amethyst/15 rounded-full blur-[80px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-plum/50 rounded-full blur-[80px] pointer-events-none" />

                    <div className="relative z-10 grid gap-8 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-white/10 text-left">
                        {/* Setup */}
                        <div className="pt-6 md:pt-0 pb-6 md:pb-0 md:px-6 first:pt-0 first:px-0 last:pb-0 last:px-0 flex flex-col justify-center">
                            <p className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">Setup</p>
                            <div className="text-3xl font-bold text-white mb-2">$1,500 - $2,500</div>
                            <p className="text-white/70 text-sm">one-time fee.</p>
                            <div className="mt-4 bg-crimson/10 text-crimson text-xs font-semibold px-3 py-1.5 rounded-lg inline-block self-start border border-crimson/20">
                                Waived with a 90-day commitment
                            </div>
                        </div>

                        {/* Retainer */}
                        <div className="pt-6 md:pt-0 pb-6 md:pb-0 md:px-6 first:pt-0 first:px-0 last:pb-0 last:px-0 flex flex-col justify-center">
                            <p className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">Monthly Retainer</p>
                            <div className="text-3xl font-bold text-white mb-2">$1,500</div>
                            <p className="text-white/70 text-sm">per month.</p>
                        </div>

                        {/* Hard costs */}
                        <div className="pt-6 md:pt-0 pb-6 md:pb-0 md:px-6 first:pt-0 first:px-0 last:pb-0 last:px-0 flex flex-col justify-center">
                            <p className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">Hard Costs</p>
                            <div className="text-xl font-bold text-white mb-2">Billed at Cost</div>
                            <p className="text-white/70 text-sm">Domains, sending tools, and software are billed directly to you.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
