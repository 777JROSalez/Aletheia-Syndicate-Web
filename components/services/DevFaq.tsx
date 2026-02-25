import React, { useState } from 'react';

const faqs = [
    {
        q: 'What technologies do you use?',
        a: 'I primarily build with Next.js, React, and TypeScript for the frontend, with options like Sanity, Supabase, or PostgreSQL for the backend depending on your needs.',
    },
    {
        q: 'Will my website be fast?',
        a: 'Performance is a core requirement, not an afterthought. Every project is built with image optimization, code splitting, caching, and CDN delivery baked in. Sites built this way routinely score 90+ on Google PageSpeed Insights.',
    },
    {
        q: 'Can you work with my existing design?',
        a: 'Absolutely. If you have designs from a designer or a style guide you want matched, I can build to that specification. I can also handle the full design-to-development workflow if needed.',
    },
    {
        q: 'How long does development take?',
        a: 'Timelines vary by scope. A standard marketing site typically takes 3–6 weeks. More complex sites with custom functionality, integrations, or large content libraries take longer. I provide a detailed schedule after scoping your project.',
    },
];

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
    <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        className={`transition-transform duration-300 text-white/40 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
        aria-hidden="true"
    >
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const DevFaq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Common questions about this service
                    </p>
                </div>

                <div className="space-y-3 fade-up">
                    {faqs.map((faq, i) => (
                        <div
                            key={faq.q}
                            className="rounded-2xl border border-white/8 bg-surface overflow-hidden hover:border-crimson/25 transition-colors duration-300"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                                aria-expanded={openIndex === i}
                            >
                                <span className="font-semibold text-white text-sm md:text-base">{faq.q}</span>
                                <ChevronIcon open={openIndex === i} />
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-400 ease-in-out ${openIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="px-6 pb-5 text-white/60 text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DevFaq;
