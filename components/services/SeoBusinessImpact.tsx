import React from 'react';

const SeoBusinessImpact: React.FC = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        What This Actually Means For Your Business
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        The real-world impact of professional service
                    </p>
                </div>

                <div className="space-y-6 fade-up">
                    <p className="text-white/70 text-lg leading-relaxed">
                        Over half of all website traffic comes from organic search. When someone searches for what you offer, you either appear in the results or your competitors do. SEO is the work that determines which side of that equation you land on.
                    </p>
                    <p className="text-white/70 text-lg leading-relaxed">
                        SEO is not a one-time project. Search engines constantly update their algorithms. Competitors are working on their own rankings. Content gets stale. Technical issues creep in. Sustainable search visibility requires ongoing attention.
                    </p>
                </div>

                {/* Stat row */}
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 fade-up">
                    {[
                        { stat: '53%', label: 'Of all website traffic comes from organic search' },
                        { stat: '6–12m', label: 'Typical timeline to see significant ranking improvements' },
                        { stat: '14.6%', label: 'Organic search conversion rate vs 1.7% for outbound leads' },
                    ].map(({ stat, label }) => (
                        <div key={stat} className="rounded-2xl border border-white/8 bg-surface p-6 text-center">
                            <div className="text-4xl font-bold text-gradient-crimson-ember mb-2">{stat}</div>
                            <p className="text-white/50 text-sm leading-snug">{label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SeoBusinessImpact;
