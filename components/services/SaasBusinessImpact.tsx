import React from 'react';

const SaasBusinessImpact: React.FC = () => {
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
                        A SaaS product is not a website with a login page. It is a software application that solves a specific problem for a specific audience, delivered through the browser instead of installed on a computer. Building one requires different thinking than building a website.
                    </p>
                    <p className="text-white/70 text-lg leading-relaxed">
                        SaaS products have user accounts and permissions. They store and process customer data. They handle payments and subscriptions. They need to stay online and perform consistently. They evolve based on user feedback. Getting these fundamentals wrong creates problems that compound over time.
                    </p>
                </div>

                {/* Stat row */}
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 fade-up">
                    {[
                        { stat: '8–12w', label: 'Typical MVP timeline from concept to launch' },
                        { stat: '70%', label: 'Of SaaS startups fail due to poor technical foundations' },
                        { stat: '3x', label: 'Cost to fix architectural problems post-launch vs pre-launch' },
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

export default SaasBusinessImpact;
