import React from 'react';

const Guarantee: React.FC = () => {
    return (
        <section className="relative py-24 bg-gradient-to-br from-plum to-amethyst border-y border-white/10">
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl text-center relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-8 text-white backdrop-blur-sm border border-white/20">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>

                <h2 className="text-3xl md:text-5xl font-serif font-black tracking-tight text-white mb-8 uppercase tracking-wide">
                    If We Don't Hit 22 Booked Estimates In Your First 30 Days, We Keep Working For Free Until We Do.
                </h2>

                <div className="text-2xl md:text-3xl text-gold font-bold mb-6">
                    No renegotiation. No new contract. No bill.
                </div>

                <p className="text-xl text-white/90 font-medium mb-4">
                    The program runs for 90 days. Your first 30 days are the performance checkpoint. If we have not hit 22 booked estimates by then, we extend your engagement at no additional cost — and we do not stop until the number is reached.
                </p>

                <p className="text-base text-white/70 mb-12">
                    The risk is entirely ours. You capture the estimates.
                </p>

                <div className="max-w-2xl mx-auto bg-black/20 rounded-xl p-6 border border-white/20 backdrop-blur-sm">
                    <p className="text-white/90 text-sm leading-relaxed font-medium">
                        A "booked estimate" is a confirmed, calendar-scheduled appointment with a real homeowner or decision maker in your Houston service area. Not a click. Not a form fill. A real booking — with a name and a time on your calendar.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Guarantee;
