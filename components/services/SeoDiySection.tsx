import React from 'react';

const problems = [
    {
        title: 'The Information Problem',
        body1: 'Search engines do not publish their ranking algorithms. Everything in SEO is based on testing, observation, and educated inference. What worked two years ago might be ineffective or even harmful today. Advice from 2019 about keyword density or backlink building could actively hurt your site.',
        body2: 'Professional SEO means staying current with algorithm updates, testing what actually works, and applying knowledge from working across multiple sites and industries.',
    },
    {
        title: 'The Technical Complexity',
        body1: 'Technical SEO requires understanding how websites work at a fundamental level. Implementing schema markup, fixing crawl errors, resolving duplicate content issues, and improving Core Web Vitals are not tasks most business owners can handle without development experience.',
        body2: 'Getting technical SEO wrong can make things worse. A misconfigured robots.txt can block search engines entirely. Incorrect redirects can tank your rankings overnight.',
    },
    {
        title: 'The Time Investment',
        body1: 'SEO takes time to show results. Rankings do not improve overnight. The work you do today shows up in rankings months from now. This creates a dangerous situation for DIY SEO: you make changes, see no immediate results, assume it is not working, and try something else.',
        body2: 'Professional SEO includes the patience and consistency that results require, plus the experience to know whether something is not working or just needs more time.',
    },
    {
        title: 'The Opportunity Cost',
        body1: 'Hours spent learning SEO basics, auditing your site, researching keywords, and creating content are hours not spent on your actual business. For most business owners, that time is worth more focused on what they do best.',
        body2: null,
    },
];

const SeoDiySection: React.FC = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Why DIY SEO Often Backfires
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Understanding the limitations
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        SEO information is everywhere online. Blog posts, YouTube videos, and courses promise to teach you everything you need to know. Some of this information is good. Much of it is outdated, incomplete, or flat-out wrong.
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

export default SeoDiySection;
