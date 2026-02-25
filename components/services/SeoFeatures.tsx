import React, { useState } from 'react';

const features = [
    {
        title: 'Technical Foundation',
        body: 'Before search engines can rank your content, they need to find it, crawl it, and understand it. Technical SEO addresses the infrastructure: site speed, mobile responsiveness, URL structure, XML sitemaps, robots.txt, canonical tags, schema markup, and the dozens of other technical factors that affect how search engines see your site.',
    },
    {
        title: 'Keyword Research and Strategy',
        body: 'Understanding what your potential customers actually search for shapes everything else. Professional keyword research identifies the terms worth targeting based on search volume, competition, and relevance to your business. This informs content creation, page structure, and optimization priorities.',
    },
    {
        title: 'On-Page Optimization',
        body: 'Every page on your site is an opportunity to rank for relevant searches. On-page optimization ensures each page has proper title tags, meta descriptions, heading structures, internal links, and content that serves both users and search engines.',
    },
    {
        title: 'Content Strategy',
        body: 'Search engines reward sites that provide valuable, comprehensive content. Content strategy identifies what topics to cover, what formats to use, and how to structure content to capture search traffic while serving your audience.',
    },
    {
        title: 'Local SEO',
        body: 'For businesses serving specific geographic areas, local SEO is critical. This includes Google Business Profile optimization, local citation building, review management, and location-specific content.',
    },
    {
        title: 'Analytics and Reporting',
        body: 'SEO without measurement is guessing. Professional SEO includes proper tracking setup, regular reporting on rankings and traffic, and analysis that connects search performance to business outcomes.',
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

const SeoFeatures: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 bg-surface/50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        What Professional SEO Includes
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Comprehensive service breakdown
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        Professional SEO combines technical optimization, strategic content, and ongoing refinement to improve your search visibility and drive qualified traffic to your business.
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

export default SeoFeatures;
