import React from 'react';

const DevBusinessImpact: React.FC = () => {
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
                        Development is the foundation your website sits on. Design gets the attention, but development determines whether your site loads in one second or five, whether it shows up in search results or gets buried, whether you can add features next year or need to start over.
                    </p>
                    <p className="text-white/70 text-lg leading-relaxed">
                        The technology choices made during development have consequences that last years. A site built on outdated technology becomes harder and more expensive to maintain over time. A site built on the wrong platform locks you into limitations you did not know existed until you hit them.
                    </p>
                </div>

                {/* Stat row */}
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 fade-up">
                    {[
                        { stat: '1s', label: 'Load time delay reduces conversions by 7%' },
                        { stat: '53%', label: 'Of mobile users leave sites that take over 3 seconds' },
                        { stat: '500KB', label: 'Professionally built sites vs 3–5 MB on page builders' },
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

export default DevBusinessImpact;
