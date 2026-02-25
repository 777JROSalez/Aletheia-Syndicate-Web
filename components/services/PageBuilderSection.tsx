import React from 'react';

const problems = [
    {
        title: 'The Performance Problem',
        body1: 'Page builders generate bloated code. They load resources you do not use because the builder needs to support features you might use. They add tracking scripts, widget libraries, and framework overhead that slow everything down.',
        body2: 'A typical Wix site loads 3–5 MB of data. A professionally built site doing the same thing loads 500 KB. That difference matters when 53% of mobile users abandon sites that take longer than three seconds to load.',
    },
    {
        title: 'The SEO Problem',
        body1: 'Search engines cannot see your website the way humans do. They read the code. Page builders generate code that is often difficult for search engines to parse correctly. Important content gets buried in nested divs. Heading structures are wrong. Schema markup is missing or incorrect. Internal linking is limited by the platform\'s structure.',
        body2: 'Professional development creates clean, semantic HTML that search engines understand. Metadata is properly implemented. Schema markup tells Google exactly what your content is. The technical foundation supports your SEO efforts instead of undermining them.',
    },
    {
        title: 'The Customization Ceiling',
        body1: 'Every page builder has limits. You will not see them until you need something the platform cannot do. Maybe it is a specific integration your business requires. Maybe it is a feature your competitor has. Maybe it is performance that the platform cannot achieve.',
        body2: 'At that point, you face a choice: accept the limitation or rebuild on something else. Professional development on an open technology stack means you are never locked in. Any feature that can be built, can be added.',
    },
    {
        title: 'The Lock-In Problem',
        body1: 'Your Squarespace site cannot move to another platform. Your Wix content is trapped in Wix. These platforms have no incentive to make leaving easy because keeping you locked in is their business model.',
        body2: 'Professional development on open-source technology means you own your code. You can host it anywhere. You can hire any developer to work on it. Your website is an asset you control, not a rental agreement.',
    },
];

const PageBuilderSection: React.FC = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Why Page Builders Create Problems
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Understanding the limitations
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        Platforms like Wix, Squarespace, and WordPress with visual builders have made it possible for anyone to create a website without code. This is genuinely useful for certain situations. It is also genuinely problematic for businesses that need their website to perform.
                    </p>
                </div>

                <div className="space-y-6 fade-up">
                    {problems.map((problem) => (
                        <div key={problem.title} className="rounded-2xl border border-white/8 bg-surface p-8">
                            <h3 className="text-lg font-bold text-white mb-4">{problem.title}</h3>
                            <div className="space-y-3 text-white/60 leading-relaxed text-sm md:text-base">
                                <p>{problem.body1}</p>
                                <p>{problem.body2}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PageBuilderSection;
