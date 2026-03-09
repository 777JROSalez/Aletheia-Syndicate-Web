import React from 'react';

// Phase 1 — build components deployed in the first 30 days
const PHASE_ONE_COMPONENTS = [
    'Lead list and targeting built exclusively around your trucks and service area.',
    '3-angle email sequences tested on homeowners in your specific market.',
    'Sending infrastructure, inbox monitoring, and deliverability managed end-to-end.',
    'Daily reply handling to convert conversations into booked estimate calls.',
    'Weekly report: volume sent, replies, positive replies, and booked estimates.',
];

// Phase 2 — conversion layer added over outreach in days 30–90
const PHASE_TWO_COMPONENTS = [
    'A dedicated landing page engineered to convert estimate requests in your market.',
    'Automated follow-up sequences so no lead goes cold without a response.',
    'Calendar integration for direct scheduling — no phone tag, no back-and-forth.',
    'Centralized CRM and reporting dashboard so you see ROI on every campaign.',
];

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 text-crimson flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
);

const OfferStack: React.FC = () => {
    return (
        <section className="relative py-24 bg-background border-t border-white/5">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">

                {/* Header */}
                <div className="text-center mb-8">
                    <p className="text-crimson text-xs font-bold uppercase tracking-[0.15em] mb-4">The Deployment</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-6">
                        What We Build for Your Operation
                    </h2>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                        Every deployment is scoped around your trucks, service area, current lead flow, and growth target — determined during the Revenue Gap Audit.
                    </p>
                </div>

                {/* Bridge paragraph — sets correct psychology */}
                <div className="max-w-3xl mx-auto mb-16 bg-surface-elevated/30 border border-white/5 rounded-2xl px-8 py-6 text-center">
                    <p className="text-white/60 text-sm leading-relaxed">
                        The audit call is where we determine exactly what your operation needs. What you see below are the <span className="text-white font-medium">system components</span> we install — not a menu to choose from. Scope, sequencing, and timeline are set after we understand your numbers.
                    </p>
                </div>

                {/* Build layer cards */}
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">

                    {/* Build Layer 1 */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-white/5 ring-1 ring-white/5 flex flex-col transition-all hover:shadow-lg hover:bg-surface-elevated/60">
                        <p className="text-crimson text-xs font-bold uppercase tracking-[0.15em] mb-2">Build Layer 1 — First 30 Days</p>
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">Outreach Engine</h3>
                        <p className="text-white/50 font-medium mb-8 text-sm">AI-powered lead identification and cold email deployment, targeted to your service area</p>

                        <ul className="space-y-4 mb-10 flex-1">
                            {PHASE_ONE_COMPONENTS.map((component, i) => (
                                <li key={i} className="flex gap-3 text-white/70 text-sm">
                                    <CheckIcon />
                                    <span>{component}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Build Layer 2 */}
                    <div className="bg-surface-elevated/60 backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-crimson/50 ring-1 ring-crimson/30 relative flex flex-col shadow-crimson-glow hover:bg-surface-elevated/80 transition-colors">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-crimson text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                            Layered on top of Build 1
                        </div>
                        <p className="text-crimson text-xs font-bold uppercase tracking-[0.15em] mb-2">Build Layer 2 — Days 30–90</p>
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">Pipeline & Booking Infrastructure</h3>
                        <p className="text-white/50 font-medium mb-8 text-sm">Full conversion layer added over outreach — landing page, automation, calendar, and reporting</p>

                        <ul className="space-y-4 mb-10 flex-1">
                            {PHASE_TWO_COMPONENTS.map((component, i) => (
                                <li key={i} className="flex gap-3 text-white/80 text-sm">
                                    <CheckIcon />
                                    <span>{component}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* CTA pre-frame — deployment framing */}
                <div className="max-w-2xl mx-auto mb-8 space-y-2 text-sm text-white/50 leading-relaxed text-center">
                    <p>During the audit, we assess your truck capacity, service area, and current close rate to determine which build layers you actually need — and in what order.</p>
                    <p>You'll leave knowing your deployment path, your expected lead volume, and what the first 30 days look like. No guessing.</p>
                </div>

                <a
                    href="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson/50"
                >
                    Scope My Custom Deployment — Free
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>

            </div>
        </section>
    );
};

export default OfferStack;
