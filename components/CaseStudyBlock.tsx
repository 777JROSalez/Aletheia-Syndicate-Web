import React from 'react';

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
                    <span className="text-white/30 text-xs">Houston, TX · HVAC Operator</span>
                </div>

                {/* Headline */}
                <h3 className="relative z-10 text-2xl md:text-3xl font-serif font-bold text-white mb-4 leading-snug">
                    How a 3-truck Houston HVAC company added{' '}
                    <span className="text-crimson">37 booked estimates</span> in their first 30 days.
                </h3>

                {/* Story */}
                <div className="relative z-10 space-y-4 text-white/65 text-sm leading-relaxed mb-10">
                    <p>
                        The owner came in running off referrals and one annual maintenance contract. March was hitting hard
                        and the dispatch board had gaps every week. He had tried a shared lead service and spent $1,800
                        in a month racing three competitors on every single job.
                    </p>
                    <p>
                        We launched the Full Lead Engine in week one. By day 9, the first booked estimates were on the
                        calendar. By day 30, we had delivered 37 confirmed appointments with property managers and
                        homeowners across the southwest Houston corridor.
                    </p>
                    <p className="font-semibold text-white/80">
                        Two of those estimates converted into full system replacements in the first month alone.
                    </p>
                </div>

                {/* Stat grid */}
                <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: 'Days to First Result', value: '9' },
                        { label: 'Booked Estimates', value: '37' },
                        { label: 'Full System Installs', value: '2' },
                        { label: 'ROI (Month 1)', value: '4.2×' },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-black/20 rounded-xl p-4 border border-white/10 text-center">
                            <div className="text-2xl md:text-3xl font-bold text-crimson mb-1">{stat.value}</div>
                            <div className="text-white/50 text-xs leading-tight">{stat.label}</div>
                        </div>
                    ))}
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
