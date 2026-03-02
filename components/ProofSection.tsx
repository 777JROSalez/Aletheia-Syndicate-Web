import React from 'react';
import CaseStudyBlock from './CaseStudyBlock';
import TestimonialsCarousel from './TestimonialsCarousel';

/* ─────────────────────────────────────────────────────────
   Dashboard image metadata
───────────────────────────────────────────────────────── */
const DASHBOARDS = [
    {
        src: '/dashboard-instantly.png',
        alt: 'Instantly.ai outreach campaign analytics showing 38.4% open rate and 23 HVAC opportunities',
        label: 'Outreach Analytics — Instantly.ai',
        badge: 'Email System',
    },
    {
        src: '/dashboard-ghl.png',
        alt: 'GoHighLevel CRM pipeline showing 64 booked appointments and $38.4K won revenue',
        label: 'Pipeline Dashboard — GoHighLevel CRM',
        badge: 'CRM',
    },
];

const ProofSection: React.FC = () => {
    return (
        <section className="relative py-24 bg-background">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-crimson text-sm font-bold uppercase tracking-[0.15em] mb-3">
                        Proof of work
                    </p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white">
                        The Results
                    </h2>
                    <p className="mt-4 text-white/50 text-base max-w-xl mx-auto leading-relaxed">
                        Real campaign data from the systems we run — not stock screenshots.
                    </p>
                </div>

                {/* Dashboard screenshots */}
                <div className="grid md:grid-cols-2 gap-6 mb-20">
                    {DASHBOARDS.map((dash) => (
                        <div
                            key={dash.label}
                            className="bg-surface border border-white/10 rounded-2xl overflow-hidden shadow-xl group hover:border-white/20 transition-colors"
                        >
                            {/* Label bar above image */}
                            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8 bg-white/3">
                                <span className="text-white/60 text-xs font-medium tracking-wide">
                                    {dash.label}
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-widest bg-crimson/15 text-crimson border border-crimson/25 rounded px-2 py-0.5">
                                    {dash.badge}
                                </span>
                            </div>
                            {/* Screenshot */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={dash.src}
                                    alt={dash.alt}
                                    className="w-full h-auto object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                                    loading="lazy"
                                />
                                {/* Subtle bottom fade so it blends into the card */}
                                <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-surface/60 to-transparent pointer-events-none" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Case study narrative */}
                <CaseStudyBlock />

                {/* ─── Testimonials carousel ─── */}
                <TestimonialsCarousel />


            </div>
        </section>
    );
};

export default ProofSection;
