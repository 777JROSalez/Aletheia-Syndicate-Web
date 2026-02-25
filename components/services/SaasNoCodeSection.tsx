import React from 'react';

const problems = [
    {
        title: 'Performance Limitations',
        body1: 'No-code platforms generate inefficient code because they need to handle any possible configuration. As your user base grows, performance degrades faster than it would with custom development.',
        body2: null,
    },
    {
        title: 'Feature Constraints',
        body1: 'Every no-code platform has boundaries. When you hit them, you cannot code around them. You are dependent on the platform adding the feature you need or finding a workaround that compromises your product.',
        body2: null,
    },
    {
        title: 'Integration Challenges',
        body1: 'Connecting to external services, APIs, and data sources often requires custom code. No-code platforms support common integrations but struggle with anything outside their predetermined list.',
        body2: null,
    },
    {
        title: 'Ownership Questions',
        body1: 'If your product is built on Bubble and Bubble changes their pricing, shuts down, or makes decisions you disagree with, your options are limited. You cannot take your code and move elsewhere because there is no code to take.',
        body2: null,
    },
    {
        title: 'Investor and Acquirer Concerns',
        body1: 'If you plan to raise funding or eventually sell your company, technical due diligence will examine your stack. Products built on no-code platforms often raise concerns about scalability, maintainability, and long-term viability.',
        body2: null,
    },
];

const SaasNoCodeSection: React.FC = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Why No-Code and Low-Code Have Limits
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Understanding the limitations
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        No-code platforms like Bubble and low-code tools have made it possible to build functional applications without traditional development. For prototyping and simple internal tools, they can be valuable. For products you plan to scale into a real business, they create constraints.
                    </p>
                </div>

                <div className="space-y-6 fade-up">
                    {problems.map((problem) => (
                        <div key={problem.title} className="rounded-2xl border border-white/8 bg-surface p-8">
                            <h3 className="text-lg font-bold text-white mb-4">{problem.title}</h3>
                            <div className="space-y-3 text-white/60 leading-relaxed text-sm md:text-base">
                                <p>{problem.body1}</p>
                                {problem.body2 && <p>{problem.body2}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SaasNoCodeSection;
