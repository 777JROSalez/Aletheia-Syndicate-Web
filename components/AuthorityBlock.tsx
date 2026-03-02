import React from 'react';

const SIGNALS = [
    'Local to the Houston market — not a national call center.',
    'We operate as a lean team, not a bloated agency.',
    'Every campaign is built and managed by the same hands that answer your questions.',
    'We only take HVAC operators we can actually win for.',
];

const AuthorityBlock: React.FC = () => {
    return (
        <section className="relative py-24 bg-surface border-t border-white/5 overflow-hidden">
            {/* Background ambient glow */}
            <div
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    background:
                        'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(151,101,192,0.06) 0%, transparent 70%)',
                }}
            />

            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="grid gap-12 lg:grid-cols-2 items-center">

                    {/* Portrait */}
                    <div className="relative hidden lg:block">
                        <div
                            className="relative rounded-2xl overflow-hidden border border-white/10 ring-1 ring-gold/20 shadow-2xl"
                            style={{ boxShadow: '0 0 40px rgba(220,20,60,0.15), 0 32px 80px rgba(0,0,0,0.5)' }}
                        >
                            <img
                                src="/portrait.png"
                                alt="Tyler Tejral — Founder of Aletheia Syndicate"
                                className="w-full h-[480px] object-cover object-center"
                                style={{ mixBlendMode: 'luminosity', opacity: 0.85 }}
                            />
                            {/* Bottom gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-transparent to-transparent" />
                            {/* Name badge */}
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="inline-flex items-center gap-3 bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
                                    <div className="w-2 h-2 rounded-full bg-crimson flex-shrink-0" />
                                    <div>
                                        <p className="text-white font-bold text-sm">Tyler Tejral</p>
                                        <p className="text-gold/80 text-xs">Founder, Aletheia Syndicate</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="space-y-8">
                        <div>
                            <p className="text-crimson text-sm font-bold uppercase tracking-[0.15em] mb-3">
                                Who you are working with
                            </p>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-6 leading-snug">
                                We are not a marketing agency.<br />
                                <span className="text-white/60">We are a lead engine</span> built for operators.
                            </h2>
                            <p className="text-lg text-white/65 leading-relaxed">
                                Aletheia Syndicate was built because the options available to local service operators were all
                                broken — overpriced agencies, shared lead marketplaces, and ads with no follow-up system.
                                We built the alternative: a ruthless, automated machine that fills your calendar before you
                                even pick up the phone.
                            </p>
                        </div>

                        <ul className="space-y-4">
                            {SIGNALS.map((signal, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-full bg-crimson/10 border border-crimson/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3.5 h-3.5 text-crimson" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <p className="text-white/70 text-sm leading-relaxed">{signal}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AuthorityBlock;
