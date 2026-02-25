import React, { useState } from 'react';

const features = [
    {
        title: 'Discovery and Strategy',
        body: 'Before any design work begins, I research your industry, study your competitors, and understand your customers. What works for a law firm does not work for a fitness studio. Design decisions should be informed by who you are trying to reach and what action you want them to take.',
    },
    {
        title: 'Conversion Architecture',
        body: 'Every page has a job. The homepage builds trust and directs traffic. Service pages educate and persuade. The contact page removes friction. Professional design maps out these user journeys before picking fonts and colors.',
    },
    {
        title: 'Visual Hierarchy',
        body: 'Visitors do not read websites, they scan them. Professional design controls what they see first, second, and third. Headlines, images, buttons, and white space are arranged to guide attention toward your goals.',
    },
    {
        title: 'Mobile-First Approach',
        body: 'Over 60% of web traffic comes from mobile devices. Professional design starts with the mobile experience and scales up, not the other way around. This is not just resizing elements — it is rethinking navigation, touch targets, content priority, and load times.',
    },
    {
        title: 'Brand Consistency',
        body: 'Your website should feel like an extension of your business, not a generic template with your logo dropped in. Colors, typography, imagery, and tone of voice work together to reinforce who you are and build recognition.',
    },
];

const CheckIcon: React.FC = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-crimson flex-shrink-0 mt-0.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M9 12l2 2 4-4" />
    </svg>
);

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
    <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        className={`transition-transform duration-300 text-white/40 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
    >
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const DesignFeatures: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 bg-surface/50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        What Professional Design Includes
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Comprehensive service breakdown
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        Professional web design is strategic, not decorative. Every design decision serves a business purpose and is informed by your specific audience and goals.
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

export default DesignFeatures;
