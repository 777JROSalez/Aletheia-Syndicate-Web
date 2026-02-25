import React, { useState } from 'react';

const features = [
    {
        title: 'Product Strategy',
        body: 'Before writing code, I help you define what you are actually building. Who is this for? What problem does it solve? What is the minimum feature set that delivers value? What does the business model look like? These questions shape technical decisions that are expensive to change later.',
    },
    {
        title: 'Architecture Design',
        body: 'SaaS products need to handle growth. A database structure that works for 100 users might collapse at 10,000. An architecture decision that saves time now might create scaling nightmares later. Professional development thinks through these scenarios before they become emergencies.',
    },
    {
        title: 'Authentication and Permissions',
        body: 'Users need to sign up, log in, reset passwords, and manage their accounts. Different users need different access levels. Teams need to share accounts. Single sign-on might be required for enterprise customers. Authentication sounds simple but the details matter.',
    },
    {
        title: 'Data Management',
        body: 'What data do you collect? Where is it stored? How is it backed up? Who can access it? How long do you keep it? What happens when a user wants to delete their account? Professional development addresses these questions with proper database design, backup systems, and data policies.',
    },
    {
        title: 'Payment Integration',
        body: 'Subscription billing, usage-based pricing, free trials, upgrades, downgrades, refunds, failed payments, invoicing. Payment systems are complex and getting them wrong means lost revenue or angry customers.',
    },
    {
        title: 'Deployment and Operations',
        body: 'Your product needs to be online and working. Professional development includes deployment pipelines, monitoring, error tracking, and the infrastructure to keep things running smoothly.',
    },
];

const CheckIcon: React.FC = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-crimson flex-shrink-0 mt-0.5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M9 12l2 2 4-4" />
    </svg>
);

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
    <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        className={`transition-transform duration-300 text-white/40 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        aria-hidden="true"
    >
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const SaasFeatures: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 bg-surface/50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        What Professional SaaS Development Includes
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Comprehensive service breakdown
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        Building a SaaS product requires technical expertise across multiple domains: product strategy, architecture, authentication, data management, payments, and ongoing operations.
                    </p>
                </div>

                <div className="space-y-3 fade-up">
                    {features.map((feature, i) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-white/8 bg-surface overflow-hidden transition-all duration-300 hover:border-crimson/30"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                                aria-expanded={openIndex === i}
                            >
                                <div className="flex items-center gap-3">
                                    <CheckIcon />
                                    <span className="font-semibold text-white">{feature.title}</span>
                                </div>
                                <ChevronIcon open={openIndex === i} />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-400 ease-in-out ${openIndex === i ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="px-6 pb-5 text-white/60 leading-relaxed text-sm md:text-base pl-[54px]">
                                    {feature.body}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SaasFeatures;
