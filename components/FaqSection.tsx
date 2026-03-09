import React, { useState } from 'react';

const FAQS = [
    {
        topic: 'Referrals',
        q: 'We already get plenty of referrals.',
        a: 'Referrals are great, but they are completely out of your control. You cannot scale them or predict them. We build a controlled pipeline you can turn up when you need it — without waiting on a client to talk to their neighbor.'
    },
    {
        topic: 'Ads',
        q: 'We tried ads and it failed.',
        a: 'Ads alone usually fail because the follow-up is too slow and the lead quality is too broad. We do not focus on clicks. We focus on booked estimates on your calendar. We handle all follow-up automatically so no lead is wasted.'
    },
    {
        topic: 'Exclusivity',
        q: 'Are leads shared with other companies?',
        a: 'No. Every lead we generate is exclusive to your business. When we build a pipeline for you, it is yours — not shared across four other HVAC companies in your market.'
    },
    {
        topic: 'Timeline',
        q: 'How fast will I see results?',
        a: 'You will begin to see your first booked estimates in 7 to 10 days after the outreach engine goes live. The pipeline compounds over the full 90-day engagement — most clients see their best results in month two and three.'
    },
    {
        topic: 'Time Commitment',
        q: 'How much time will this take from me?',
        a: 'Very little. We handle outreach, follow-up, and booking. Your job is to show up to the estimate and close. Most clients spend under 30 minutes a week reviewing their reporting dashboard.'
    },
    {
        topic: 'Investment',
        q: 'What does this cost?',
        a: 'The investment is discussed on the Revenue Gap Audit call. It is structured as a 90-day program because pipelines take time to compound — not because we want a long contract. Most clients recoup the full 90-day investment from one or two new system installs. Pay-in-full and payment plan options are both available.'
    },
    {
        topic: 'Guarantee',
        q: 'What if it does not work?',
        a: 'If we do not generate 22 booked estimates in the first 30 days of active deployment, we extend your 90-day engagement at no additional cost until we do. The program is built to produce for 90 days. The guarantee protects month one. The risk is on us.'
    }
];

const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="relative py-24 bg-surface border-t border-white/5">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-6">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-4">
                    {FAQS.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-surface-elevated border-white/5 ring-1 ring-white/5 shadow-lg' : 'bg-transparent border-white/10 hover:border-white/20'
                                    }`}
                            >
                                <button
                                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                                    onClick={() => toggleFaq(index)}
                                >
                                    <span className="font-semibold text-lg text-white pr-8">{faq.q}</span>
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${isOpen ? 'border-gold text-gold rotate-45' : 'border-white/20 text-white/50'
                                        }`}>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </div>
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <div className="px-6 pb-6 text-white/70 leading-relaxed text-base">
                                        {faq.a}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
