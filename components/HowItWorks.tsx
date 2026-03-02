import React from 'react';

const STEPS = [
    {
        number: '01',
        roman: 'I.',
        title: 'Targeted Outreach',
        description:
            'Hyper-local cold email campaigns targeting property managers and homeowners across your Houston service area. Landing pages built to force a decision.',
        tag: 'Website / Funnels',
        accent: 'from-crimson to-amethyst',
    },
    {
        number: '02',
        roman: 'II.',
        title: 'Automated Follow-Up',
        description:
            'Every reply, missed call, and inquiry is caught and nurtured automatically inside a full CRM pipeline. No manual chasing. We plug into your existing system or build it for you.',
        tag: 'CRM + Automation',
        accent: 'from-amethyst to-crimson',
    },
    {
        number: '03',
        roman: 'III.',
        title: 'Booked Estimates',
        description:
            'Qualified appointments land directly on your calendar. Your only job is to prepare and show up. We handle everything before the handshake.',
        tag: '240+ Jobs Won',
        accent: 'from-crimson to-gold',
    },
];

const HowItWorks: React.FC = () => {
    return (
        <section id="how-it-works" className="relative py-24 bg-background overflow-hidden">
            {/* Background ambient glow */}
            <div
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    background:
                        'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(151,101,192,0.08) 0%, transparent 70%)',
                }}
            />

            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">

                {/* Section header */}
                <div className="text-center mb-12 fade-up">
                    <p className="text-crimson text-sm font-bold uppercase tracking-[0.15em] mb-3">
                        The Mechanism
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">
                        Here is exactly how our system works.
                    </h2>
                </div>

                {/* Diagram centerpiece */}
                <div className="fade-up mb-16">
                    {/* Framing copy above */}
                    <div className="text-center mb-8">
                        <p className="text-xl font-serif font-semibold text-gold">
                            The Engine Behind Your Booked Estimates
                        </p>
                    </div>

                    {/* Diagram container */}
                    <div
                        className="relative rounded-2xl overflow-hidden border border-white/10 ring-1 ring-[#D4AF37]/20 mx-auto"
                        style={{
                            boxShadow: '0 0 40px rgba(220,20,60,0.25), 0 32px 80px rgba(0,0,0,0.6)',
                            maxWidth: '900px',
                        }}
                    >
                        {/* Radial ambient glow behind image */}
                        <div
                            className="absolute -inset-4 -z-10 opacity-40 pointer-events-none"
                            style={{
                                background:
                                    'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(220,20,60,0.35) 0%, transparent 70%)',
                            }}
                        />

                        <img
                            src="/diagram-leadgen.jpg"
                            alt="Lead Generation and Conversion System — from outreach to booked HVAC estimates"
                            className="w-full h-auto object-cover"
                            style={{ mixBlendMode: 'luminosity', opacity: 0.92 }}
                        />

                        {/* Top-to-bottom gradient overlay */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(10,5,20,0.45) 100%)',
                            }}
                        />
                    </div>

                    {/* Framing copy below */}
                    <p className="text-center text-white/60 text-base mt-6 max-w-2xl mx-auto leading-relaxed">
                        A tested, multi-stage pipeline that moves strangers into booked jobs with precision.
                    </p>
                </div>

                {/* 3-step legend cards */}
                <div className="grid md:grid-cols-3 gap-6 fade-up">
                    {STEPS.map((step) => (
                        <div
                            key={step.number}
                            className="bg-surface-elevated/40 backdrop-blur-md border border-white/10 ring-1 ring-white/5 rounded-2xl p-7 relative overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-lg"
                        >
                            {/* Left accent bar */}
                            <div
                                className={`absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b ${step.accent} opacity-80 group-hover:opacity-100 transition-opacity`}
                            />

                            {/* Ghost step number */}
                            <div className="text-7xl font-sans font-black text-white/[0.03] absolute -bottom-4 -right-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/[0.05] select-none">
                                {step.number}
                            </div>

                            {/* Tag badge */}
                            <div className="inline-block text-xs font-bold text-crimson/80 bg-crimson/10 border border-crimson/20 rounded-full px-3 py-1 mb-4">
                                {step.tag}
                            </div>

                            <h3 className="text-lg font-serif font-bold text-white mb-3 relative z-10 flex items-center gap-2">
                                <span className="text-gold text-xs font-sans tracking-widest hidden sm:inline-block">
                                    {step.roman}
                                </span>
                                {step.title}
                            </h3>
                            <p className="text-white/65 text-sm leading-relaxed relative z-10">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
