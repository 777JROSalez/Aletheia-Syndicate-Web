import React, { useState } from 'react';

const faqs = [
    {
        q: 'How long does it take to build a SaaS product?',
        a: 'An MVP typically takes 8–12 weeks. More complex products may take longer. We will define scope and timeline together during the planning phase.',
    },
    {
        q: 'Do I need to have a technical background?',
        a: 'No. Part of the value of working with a professional developer is translating your business idea into technical requirements. You bring the domain knowledge and vision; I handle the technical execution.',
    },
    {
        q: 'What technologies will my SaaS be built on?',
        a: 'Typically React or Next.js for the frontend, with a Node.js or similar backend, and a managed database like PostgreSQL via Supabase. Technology choices are made based on your specific requirements and long-term goals.',
    },
    {
        q: 'Can you integrate payments into the product?',
        a: 'Yes. Payment integration with Stripe for subscriptions, one-time payments, usage billing, and more is a core part of the SaaS development service.',
    },
    {
        q: 'What happens after the product launches?',
        a: 'Launching is the beginning, not the end. I offer ongoing support and development to help you iterate based on user feedback, add features, and scale as your user base grows.',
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

const SaasFaq: React.FC = () => {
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

export default SaasFaq;
