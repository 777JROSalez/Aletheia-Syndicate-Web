import React from 'react';

/**
 * Investment section — deliberately avoids public rate-card anchoring.
 * Designed to reduce price resistance and funnel visitors to the audit call
 * rather than trigger sticker shock or comparison shopping.
 */

const SCOPING_FACTORS = [
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        label: 'Service Area',
        description: 'The markets you operate in, current saturation, and competitive density.',
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
            </svg>
        ),
        label: 'Team Capacity',
        description: 'How many technicians are on your roster and how many more jobs you can actually absorb.',
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
        label: 'Revenue Gap',
        description: 'The difference between what your pipeline produces today and what your team can close.',
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
        ),
        label: 'Deployment Scope',
        description: 'Which systems need to be built versus integrated — outreach, booking, CRM, reporting.',
    },
];

const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="relative py-24 bg-surface border-t border-white/5">

            {/* Ambient glows */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amethyst/8 rounded-full blur-[120px]" />
            </div>

            <div className="relative mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl">

                {/* Section header */}
                <div className="text-center mb-14">
                    <p className="text-crimson text-sm font-bold uppercase tracking-[0.15em] mb-3">
                        Investment
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-5">
                        Every Installation Is{' '}
                        <span className="text-white/60">Custom-Fit.</span>
                    </h2>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto">
                        We don't publish rates because investment depends on the size of your operation, the scope
                        of your market, and how much capacity you actually have to fill. The audit call is where
                        we scope it.
                    </p>
                </div>

                {/* Main consultative card */}
                <div className="bg-surface-elevated/40 backdrop-blur-xl border border-white/5 ring-1 ring-white/5 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden mb-8">
                    <div className="absolute top-0 right-0 w-72 h-72 bg-amethyst/12 rounded-full blur-[90px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-plum/40 rounded-full blur-[80px] pointer-events-none" />

                    <div className="relative z-10">

                        {/* Top statement */}
                        <div className="text-center mb-10 pb-10 border-b border-white/8">
                            <blockquote className="text-2xl md:text-3xl font-serif font-semibold text-white leading-snug max-w-3xl mx-auto">
                                "Investment is scoped to your operation, service area, and growth target —
                                confirmed on the Revenue Gap Audit call."
                            </blockquote>
                        </div>

                        {/* Scoping factors grid */}
                        <p className="text-white/40 text-xs font-bold uppercase tracking-widest text-center mb-6">
                            What determines the scope
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            {SCOPING_FACTORS.map((factor) => (
                                <div
                                    key={factor.label}
                                    className="flex items-start gap-4 bg-white/3 rounded-2xl border border-white/5 px-6 py-5"
                                >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-amethyst/15 border border-amethyst/20 flex items-center justify-center text-amethyst">
                                        {factor.icon}
                                    </div>
                                    <div>
                                        <p className="text-white font-semibold text-sm mb-0.5">{factor.label}</p>
                                        <p className="text-white/55 text-sm leading-relaxed">{factor.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* ROI logic strip */}
                        <div className="grid md:grid-cols-3 gap-6 pt-10 border-t border-white/8">
                            <div className="md:col-span-1 flex flex-col justify-center">
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">The Math</p>
                                <p className="text-white text-lg font-bold leading-snug">One replacement job can cover the full 90-day deployment.</p>
                            </div>
                            <div className="md:col-span-1 flex flex-col justify-center">
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">What's Built</p>
                                <p className="text-white text-lg font-bold leading-snug">A complete system. Outreach engine, booking pipeline, CRM, and reporting dashboard.</p>
                            </div>
                            <div className="md:col-span-1 flex flex-col justify-center">
                                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">Payment Options</p>
                                <p className="text-white text-lg font-bold leading-snug">Pay-in-full and structured payment plan options available — confirmed on the audit.</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Audit value prop strip */}
                <div className="text-center mb-10">
                    <p className="text-white/50 text-sm max-w-xl mx-auto">
                        On the audit, we map your current lead flow, revenue gaps, and real capacity
                        before recommending any deployment. You'll leave with clarity, whether you move
                        forward with us or not.
                    </p>
                </div>

                {/* CTA */}
                <div className="flex justify-center">
                    <a
                        href="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson/50"
                    >
                        Scope My Deployment on the Revenue Gap Audit
                        <svg
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-gold"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Pricing;
