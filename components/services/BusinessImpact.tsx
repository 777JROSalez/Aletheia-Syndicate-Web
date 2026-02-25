import React from 'react';

const BusinessImpact: React.FC = () => {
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
                        A website is not a digital brochure. It is a 24/7 salesperson, a first impression machine, and often the deciding factor in whether someone chooses you or your competitor. The difference between a website that generates leads and one that just exists comes down to design decisions that most business owners never think about.
                    </p>
                    <p className="text-white/70 text-lg leading-relaxed">
                        Where do visitors look first when they land on your homepage? What makes them scroll instead of bounce? When they are ready to take action, is the path obvious or do they have to hunt for it? These questions have answers backed by data and user behavior research. Professional web design applies that knowledge to your specific business.
                    </p>
                </div>

                {/* Stat row */}
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 fade-up">
                    {[
                        { stat: '3s', label: 'Average time a visitor decides to stay or leave' },
                        { stat: '60%', label: 'Of web traffic now comes from mobile devices' },
                        { stat: '200%', label: 'Average increase in conversions from a redesign' },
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

export default BusinessImpact;
