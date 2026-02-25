import React from 'react';

const targets = [
    'Businesses not appearing in search results for relevant terms',
    'Companies dependent on paid advertising who want organic alternatives',
    'Anyone whose competitors consistently outrank them',
    'Businesses in new markets who need to establish search presence',
    'Anyone who tried SEO themselves and did not see results',
];

const ArrowIcon: React.FC = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-crimson flex-shrink-0 mt-0.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8l4 4-4 4M8 12h8" />
    </svg>
);

const SeoWhoItsFor: React.FC = () => {
    return (
        <section className="py-24 px-6 bg-surface/50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Who This Is For
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        This service is perfect for
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 fade-up">
                    {targets.map((target) => (
                        <div
                            key={target}
                            className="flex items-start gap-4 rounded-2xl border border-white/8 bg-surface p-6 transition-all duration-300 hover:border-crimson/30 hover:bg-surface-elevated group"
                        >
                            <ArrowIcon />
                            <span className="text-white/75 text-sm md:text-base leading-snug group-hover:text-white transition-colors duration-200">
                                {target}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SeoWhoItsFor;
