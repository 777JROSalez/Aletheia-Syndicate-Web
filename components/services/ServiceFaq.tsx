import React, { useState } from 'react';

const faqs = [
    {
        q: 'How long does a web design project take?',
        a: 'Most web design projects take 4-8 weeks depending on complexity. I will provide a detailed timeline during our discovery call based on your specific needs.',
    },
    {
        q: 'What makes your design approach different?',
        a: 'Every design decision is rooted in conversion strategy, not aesthetics alone. I research your industry, audience, and competitors before touching a single pixel — so the result is a site built for your business, not a generic template.',
    },
    {
        q: 'Do you work with existing brands or only new ones?',
        a: 'Both. Whether you are a new business building from scratch or an established brand that has outgrown your current site, I tailor the process to your situation.',
    },
    {
        q: 'What is included in the design package?',
        a: 'Discovery and strategy, conversion architecture planning, visual hierarchy design, mobile-first responsive layouts, brand consistency, and handoff-ready files. Development is available as a separate or bundled service.',
    },
];

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
    <svg
        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        className={`transition-transform duration-300 text-white/40 flex-shrink-0 ${open ? 'rotate-180' : ''}`}
    >
        <path d="M6 9l6 6 6-6" />
    </svg>
);

const ServiceFaq: React.FC = () => {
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

export default ServiceFaq;
