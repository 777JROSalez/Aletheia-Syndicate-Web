import React from 'react';

const FEATURES_A = [
    'Lead list and targeting for your specific Houston service area.',
    '3 angle email sequences tested to convert.',
    'Sending and optimization handled entirely through Instantly.',
    'Daily inbox management to turn replies into booked calls.',
    'Weekly report: sent, replies, positive replies, and booked calls.',
];

const FEATURES_B = [
    'A targeted landing page built specifically to convert estimate requests.',
    'Automated follow up pipeline and booking system.',
    'Calendar integration directly for estimate scheduling.',
    'Reporting dashboard tied directly to your ROI.',
];

const BULLETS = [
    'Centralized CRM + pipeline — every lead, every stage, one view.',
    'Automated text and email follow-ups — zero manual chasing.',
    'Diagnostic logic that prevents missed leads in every scenario.',
    'Full visibility dashboard for owners and dispatchers.',
];

const OfferStack: React.FC = () => {
    return (
        <section className="relative py-24 bg-background border-t border-white/5">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">

                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-6">
                        We keep things simple.
                    </h2>
                    <p className="text-xl text-white/70">
                        Choose the package that fits your current operation.
                    </p>
                </div>

                {/* Package cards */}
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
                    {/* Package A */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-white/5 ring-1 ring-white/5 flex flex-col transition-all hover:shadow-lg hover:bg-surface-elevated/60">
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">Package A</h3>
                        <p className="text-crimson font-medium mb-8">Email Only Lead Burst</p>

                        <ul className="space-y-4 mb-10 flex-1">
                            {FEATURES_A.map((feature, i) => (
                                <li key={i} className="flex gap-3 text-white/70 text-sm">
                                    <svg className="w-5 h-5 text-crimson flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Package B */}
                    <div className="bg-surface-elevated/60 backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-crimson/50 ring-1 ring-crimson/30 relative flex flex-col shadow-crimson-glow hover:bg-surface-elevated/80 transition-colors">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-crimson text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                            Primary Offer
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-white mb-2">Package B</h3>
                        <p className="text-crimson font-medium mb-8">Full HVAC Lead Engine</p>
                        <p className="text-white font-medium mb-4 text-sm">Includes everything in Package A, plus:</p>

                        <ul className="space-y-4 mb-10 flex-1">
                            {FEATURES_B.map((feature, i) => (
                                <li key={i} className="flex gap-3 text-white/80 text-sm">
                                    <svg className="w-5 h-5 text-crimson flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-12 text-center flex justify-center">
                    <a
                        href="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-crimson-dark shadow-crimson-glow hover:shadow-amethyst-glow hover:scale-[1.03] active:scale-[0.98] border border-crimson/50"
                    >
                        Book Your Free 30-Minute HVAC Revenue Gap Audit
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>

                {/* ─────────────────────────────────────────────────────────── */}
                {/* Under the Hood — Diagram #1 Sub-section                    */}
                {/* ─────────────────────────────────────────────────────────── */}
                <div className="mt-28 fade-up">

                    {/* Divider */}
                    <div className="flex items-center gap-4 mb-16">
                        <div className="h-px flex-1 bg-white/10" />
                        <div className="text-white/30 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap px-2">
                            Under the Hood
                        </div>
                        <div className="h-px flex-1 bg-white/10" />
                    </div>

                    <div className="text-center mb-10">
                        <p className="text-crimson text-sm font-bold uppercase tracking-[0.15em] mb-3">
                            The infrastructure inside every engagement
                        </p>
                        <h3 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-4">
                            The Infrastructure We Build For You
                        </h3>
                        <p className="text-lg text-white/65 max-w-3xl mx-auto leading-relaxed">
                            This system automates follow-ups, job scheduling, reminders, missed call text-backs, reviews,
                            and real-time reporting.{' '}
                            <strong className="text-white/85">
                                It replaces 5 to 10 hours of manual labor per week.
                            </strong>
                        </p>
                    </div>

                    {/* Diagram container */}
                    <div
                        className="relative rounded-2xl overflow-hidden border border-white/10 ring-1 ring-[#D4AF37]/20 mx-auto mb-12"
                        style={{
                            boxShadow: '0 0 40px rgba(220,20,60,0.25), 0 32px 80px rgba(0,0,0,0.6)',
                            maxWidth: '960px',
                        }}
                    >
                        {/* Ambient glow behind */}
                        <div
                            className="absolute -inset-4 -z-10 opacity-50 pointer-events-none"
                            style={{
                                background:
                                    'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(220,20,60,0.3) 0%, transparent 70%)',
                            }}
                        />

                        <img
                            src="/diagram-automation.jpg"
                            alt="Aletheia Syndicate Automation and Consulting Solutions — AI tools, workflows, and scheduling logic"
                            className="w-full h-auto object-cover"
                            style={{ mixBlendMode: 'luminosity', opacity: 0.90 }}
                        />

                        {/* Gradient overlay */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(10,5,20,0.40) 100%)',
                            }}
                        />
                    </div>

                    {/* Micro-bullets */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
                        {BULLETS.map((bullet, i) => (
                            <div
                                key={i}
                                className="bg-surface-elevated/40 backdrop-blur-md border border-white/10 ring-1 ring-white/5 rounded-xl p-5 flex items-start gap-3 hover:bg-white/[0.03] transition-colors"
                            >
                                <div className="w-7 h-7 rounded-full bg-crimson/10 border border-crimson/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <svg className="w-3.5 h-3.5 text-crimson" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-white/70 text-sm leading-relaxed">{bullet}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OfferStack;
