import React, { useState } from 'react';

const features = [
    {
        title: 'Modern Technology Stack',
        body: 'I build on Next.js, React, and TypeScript because they represent the current standard for production web applications. These are the same technologies used by Netflix, Nike, and hundreds of companies that cannot afford slow or unreliable websites. You get enterprise-grade technology without enterprise-grade pricing.',
    },
    {
        title: 'Performance Optimization',
        body: 'Page speed directly impacts your business. A one-second delay in load time can reduce conversions by 7%. Google uses page speed as a ranking factor. Professional development optimizes images, minimizes code, implements caching, and uses content delivery networks to make your site as fast as possible.',
    },
    {
        title: 'Clean, Documented Code',
        body: 'Code quality matters because websites need maintenance. Features get added. Bugs get fixed. Content gets updated. Clean code makes all of this faster and cheaper. Messy code means every small change takes longer than it should because developers have to untangle what the previous person did.',
    },
    {
        title: 'Security Best Practices',
        body: 'Professional development includes secure authentication, protected forms, encrypted data transmission, and defense against common attacks. This is not optional for any site that collects customer information.',
    },
    {
        title: 'Accessibility Compliance',
        body: 'Websites should work for everyone, including people using screen readers, keyboard navigation, or other assistive technologies. Beyond being the right thing to do, accessibility issues can create legal liability and exclude potential customers.',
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

const DevFeatures: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 bg-surface/50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        What Professional Development Includes
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Comprehensive service breakdown
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        Professional web development is built on modern technology, clean code, and best practices that ensure your site performs well today and remains maintainable tomorrow.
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

export default DevFeatures;
