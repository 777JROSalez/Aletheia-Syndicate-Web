import React from 'react';

/* ─────────────────────────────────────────────────────────
   Month-1 Economics breakdown data
───────────────────────────────────────────────────────── */
const MONTH1_ECON = [
    {
        label: 'Estimated revenue from Month 1 installs',
        value: '$19,400',
        note: '2 full-system replacements @ avg. $9,700/job',
    },
    {
        label: 'Investment at month-end (pro-rated)',
        value: '~$2,400',
        note: 'First-month cost of the 3-month program',
    },
    {
        label: 'Net Month-1 return',
        value: '$17,000+',
        note: 'Before service-call and tune-up revenue counted',
    },
];

const CaseStudyBlock: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto mb-16">
            <div
                className="bg-surface-elevated/40 backdrop-blur-xl border border-white/10 ring-1 ring-white/5 rounded-3xl p-8 md:p-12 relative shadow-2xl overflow-hidden"
                style={{ boxShadow: '0 0 30px rgba(220,20,60,0.12), 0 24px 60px rgba(0,0,0,0.5)' }}
            >
                {/* Background ambient glow */}
                <div
                    className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full blur-[100px] -z-0"
                    style={{ background: 'rgba(151,101,192,0.10)' }}
                />
                <div
                    className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full blur-[100px] -z-0"
                    style={{ background: 'rgba(220,20,60,0.08)' }}
                />

                {/* Label */}
                <div className="relative z-10 flex items-center gap-3 mb-8">
                    <span className="text-crimson text-xs font-bold uppercase tracking-[0.2em] border border-crimson/30 bg-crimson/10 rounded-full px-3 py-1">
                        Case Study
                    </span>
                    <span className="text-white/30 text-xs">Houston, TX · 3-Truck HVAC Operator</span>
                </div>

                {/* Headline */}
                <h3 className="relative z-10 text-2xl md:text-3xl font-serif font-bold text-white mb-2 leading-snug">
                    37 booked estimates. 2 full-system installs.{' '}
                    <span className="text-crimson">$19,400 in Month-1 revenue</span> — on a $2,400 program investment.
                </h3>
                <p className="relative z-10 text-white/40 text-sm mb-8">
                    Southwest Houston corridor · March engagement · 30-day window
                </p>

                {/* Story */}
                <div className="relative z-10 space-y-4 text-white/65 text-sm leading-relaxed mb-10">
                    <p>
                        This operator was three trucks, strong reputation, and completely dependent on referrals. March
                        shoulder season hit and his dispatch board had visible gaps every week. He had tried a shared
                        lead platform for one month — paid $1,800, competed against three other contractors on every
                        job, and closed nothing worth talking about.
                    </p>
                    <p>
                        We activated the Full Lead Engine in week one. The outreach system contacted 340 targeted
                        property managers and homeowners across his service corridor. By day 9, the first confirmed
                        estimates were on the calendar. No ad spend. No cold calls from his team.
                    </p>
                    <p className="font-semibold text-white/80">
                        By day 30: 37 booked estimates confirmed. 11 converted to paid service calls or tune-ups.
                        2 converted to full system replacements — averaging $9,700 per job.
                    </p>
                    <p>
                        Total Month-1 revenue attributable to the pipeline: approximately $19,400. His program cost
                        for that period: $2,400. The remaining two months continued to build recurring maintenance
                        relationships that will carry revenue well into summer peak.
                    </p>
                </div>

                {/* Stat grid */}
                <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: 'Days to First Booked Estimate', value: '9' },
                        { label: 'Booked Estimates, Month 1', value: '37' },
                        { label: 'Full System Replacements', value: '2' },
                        { label: 'Est. Revenue, Month 1', value: '$19.4K' },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-black/20 rounded-xl p-4 border border-white/10 text-center">
                            <div className="text-2xl md:text-3xl font-bold text-crimson mb-1">{stat.value}</div>
                            <div className="text-white/50 text-xs leading-tight">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Month-1 Economics breakdown */}
                <div className="relative z-10 mb-10">
                    <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-4">
                        Month 1 Economics — Why the Investment Makes Sense
                    </p>
                    <div className="space-y-3">
                        {MONTH1_ECON.map((row) => (
                            <div
                                key={row.label}
                                className="flex items-start justify-between gap-4 border-b border-white/8 pb-3"
                            >
                                <div>
                                    <p className="text-white/70 text-sm font-medium">{row.label}</p>
                                    <p className="text-white/35 text-xs mt-0.5">{row.note}</p>
                                </div>
                                <span className="text-white font-bold text-sm whitespace-nowrap">{row.value}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-white/35 text-xs mt-4 italic">
                        * Revenue figures are directional estimates based on reported closed jobs.
                        Individual results depend on market, ticket size, and close rate.
                    </p>
                </div>

                {/* Testimonial pull-quote */}
                <div className="relative z-10 border-l-2 border-gold pl-5">
                    <p className="text-white/80 italic text-base leading-relaxed">
                        "I was skeptical because I had tried agencies before. These guys actually built something — not
                        just ran some ads. The calendar filled up before I even had a chance to worry about it."
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                        <img
                            src="/avatar-carlos-vega.png"
                            alt="Carlos Vega, Owner of Vega HVAC Services"
                            className="w-10 h-10 rounded-full object-cover object-top border border-white/20 flex-shrink-0 shadow-md"
                        />
                        <div>
                            <p className="text-white font-semibold text-sm">Carlos Vega</p>
                            <p className="text-gold/70 text-xs">Owner · Vega HVAC Services</p>
                            <p className="text-white/30 text-xs">Southwest Houston, TX</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaseStudyBlock;
