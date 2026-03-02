import React from 'react';

const ROWS = [
    { attribute: 'Lead Ownership', shared: 'Sold to 4–6 companies', aletheia: 'Exclusive to your business' },
    { attribute: 'Lead Quality', shared: 'Unqualified click traffic', aletheia: 'Pre-qualified homeowners' },
    { attribute: 'Follow-Up', shared: 'Manual — you cold call', aletheia: 'Fully automated pipeline' },
    { attribute: 'Booking', shared: 'Hope they call back', aletheia: 'Calendar appointment confirmed' },
    { attribute: 'ROI Transparency', shared: 'Opaque — no attribution', aletheia: 'Full dashboard reporting' },
    { attribute: 'Guarantee', shared: 'None', aletheia: '22+ estimates or we work free' },
    { attribute: 'Competition', shared: 'Race to the bottom on price', aletheia: 'You show up as the authority' },
];

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 text-crimson flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
    </svg>
);

const XIcon: React.FC = () => (
    <svg className="w-5 h-5 text-white/25 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const ComparisonTable: React.FC = () => {
    return (
        <section className="relative py-24 bg-surface border-t border-white/5 overflow-hidden">
            {/* Subtle background glow */}
            <div
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    background:
                        'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(220,20,60,0.06) 0%, transparent 70%)',
                }}
            />

            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="text-center mb-14">
                    <p className="text-crimson text-sm font-bold uppercase tracking-[0.15em] mb-3">
                        Why operators switch
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">
                        Not all lead sources are equal.
                    </h2>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto">
                        Shared lead marketplaces put you in a race you cannot win. We flip the dynamic entirely.
                    </p>
                </div>

                {/* Table */}
                <div className="bg-surface-elevated/40 backdrop-blur-xl border border-white/10 ring-1 ring-white/5 rounded-3xl overflow-hidden shadow-2xl">
                    {/* Column headers */}
                    <div className="grid grid-cols-3 border-b border-white/10">
                        <div className="px-6 py-5 text-white/40 text-xs font-bold uppercase tracking-widest">
                            What Matters
                        </div>
                        <div className="px-6 py-5 text-center border-l border-white/10">
                            <span className="text-white/50 text-sm font-semibold">HomeAdvisor / Thumbtack</span>
                            <p className="text-white/25 text-xs mt-0.5">Shared leads model</p>
                        </div>
                        <div className="px-6 py-5 text-center border-l border-white/10 bg-crimson/5">
                            <span className="text-gold text-sm font-bold tracking-wide">Aletheia Syndicate</span>
                            <p className="text-crimson/70 text-xs mt-0.5 font-semibold">Your exclusive engine</p>
                        </div>
                    </div>

                    {/* Data rows */}
                    {ROWS.map((row, i) => (
                        <div
                            key={i}
                            className={`grid grid-cols-3 border-b border-white/5 last:border-b-0 transition-colors ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'
                                }`}
                        >
                            {/* Attribute */}
                            <div className="px-6 py-5 flex items-start">
                                <span className="text-white/80 text-sm font-medium leading-tight">{row.attribute}</span>
                            </div>

                            {/* Shared leads column */}
                            <div className="px-6 py-5 border-l border-white/10 flex items-start gap-2.5">
                                <XIcon />
                                <span className="text-white/40 text-sm leading-tight">{row.shared}</span>
                            </div>

                            {/* Aletheia column */}
                            <div className="px-6 py-5 border-l border-white/10 bg-crimson/[0.03] flex items-start gap-2.5">
                                <CheckIcon />
                                <span className="text-white/85 text-sm leading-tight font-medium">{row.aletheia}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ComparisonTable;
