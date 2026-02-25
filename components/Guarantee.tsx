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
                    The Math-Backed Guarantee
                </h2>

                <div className="text-2xl md:text-3xl text-gold font-bold mb-6">
                    If we do not hit 22 booked estimates in 30 days, we work for free until we do.
                </div>

                <p className="text-xl text-white/90 font-medium mb-12">
                    We carry the risk. You get the estimates.
                </p>

                <div className="max-w-2xl mx-auto bg-black/20 rounded-xl p-6 border border-white/20 backdrop-blur-sm">
                    <p className="text-white/90 text-sm leading-relaxed font-medium">
                        A booked estimate means a scheduled appointment with a real homeowner or decision maker in your service area, with a confirmed time on your calendar.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Guarantee;
