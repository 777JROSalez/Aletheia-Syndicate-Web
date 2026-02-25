import React from 'react';

const ProofSection: React.FC = () => {
    return (
        <section className="relative py-24 bg-background">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl text-center">
                <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-16">
                    The Results
                </h2>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {/* Placeholder 1 */}
                    <div className="bg-surface border border-white/10 rounded-2xl p-4 shadow-xl">
                        <div className="bg-white/5 rounded-xl aspect-[4/3] flex items-center justify-center border border-white/5 text-white/40 text-sm">
                            [Placeholder 1: Screenshot of a packed calendar showing booked estimate blocks]
                        </div>
                    </div>

                    {/* Placeholder 2 */}
                    <div className="bg-surface border border-white/10 rounded-2xl p-4 shadow-xl">
                        <div className="bg-white/5 rounded-xl aspect-[4/3] flex items-center justify-center border border-white/5 text-white/40 text-sm">
                            [Placeholder 2: Screenshot of a pipeline with multiple deals in "Booked Appointment"]
                        </div>
                    </div>
                </div>

                {/* Testimonial Placeholder */}
                <div className="max-w-3xl mx-auto bg-surface-elevated/40 backdrop-blur-xl border border-white/5 ring-1 ring-white/5 rounded-3xl p-8 md:p-12 relative shadow-2xl hover:bg-surface-elevated/50 transition-colors">
                    <svg className="absolute top-6 left-6 w-10 h-10 text-gold/20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-xl md:text-2xl font-medium text-white/90 leading-relaxed relative z-10">
                        "Aletheia Syndicate gave us the exact schedule consistency we needed going into the shoulder season. The calendar stays full."
                    </p>
                    <div className="mt-8 flex items-center justify-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20"></div>
                        <div className="text-left">
                            <div className="font-bold text-white">Local Operator</div>
                            <div className="text-sm text-white/50">Houston HVAC Owner</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProofSection;
