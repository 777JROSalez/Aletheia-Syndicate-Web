import React, { useState } from 'react';

const faqs = [
    {
        q: 'How long does SEO take to show results?',
        a: 'SEO is a long-term investment. You may see improvements within 3-6 months, with significant results typically appearing after 6-12 months of consistent effort.',
    },
    {
        q: 'Do you guarantee rankings?',
        a: 'No ethical SEO provider can guarantee specific rankings — search engine algorithms are controlled by Google and Bing, not us. What we guarantee is professional, best-practice work that gives you the best possible chance of improving your rankings over time.',
    },
    {
        q: 'Is SEO included with web development?',
        a: 'Web development projects include technical SEO best practices as a foundation — clean URLs, fast load times, proper heading structure, and metadata. Ongoing SEO strategy, content, and monitoring is a separate engagement.',
    },
    {
        q: 'What is the difference between local and national SEO?',
        a: 'Local SEO targets searches in specific geographic areas, focusing on Google Business Profile, local citations, and location-based keywords. National SEO competes for broader search terms without a geographic focus. Many small businesses benefit most from a strong local SEO foundation.',
    },
    {
        q: 'How do you measure SEO success?',
        a: 'We track keyword rankings, organic traffic, click-through rates, and conversions. The goal is not just more traffic — it is more of the right traffic that leads to real business outcomes.',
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

const SeoFaq: React.FC = () => {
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

export default SeoFaq;
