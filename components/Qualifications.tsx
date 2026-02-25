import React from 'react';

const Qualifications: React.FC = () => {
    return (
        <section className="relative py-24 bg-background">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 hidden lg:block">
                        <img
                            src="https://images.unsplash.com/photo-1517409252309-84724a4d6fcc?auto=format&fit=crop&q=80&w=2670"
                            alt="Two HVAC trucks parked next to each other"
                            className="w-full h-[500px] object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20"></div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <p className="text-crimson text-sm font-bold uppercase tracking-widest mb-3">Who this is for</p>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white mb-6">
                                We only work with operations that can handle the volume.
                            </h2>
                            <p className="text-xl text-white/70 mb-8">
                                This is a fit if you have:
                            </p>
                        </div>

                        <ul className="space-y-6">
                            {[
                                { title: '2 or more', desc: 'operating trucks.' },
                                { title: 'Capacity for', desc: '20 to 40 extra estimates monthly.' },
                                { title: 'Willingness', desc: 'to run a 90-day test.' },
                                { title: 'Ability', desc: 'to answer leads quickly or allow our automation to book estimates for you.' }
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-crimson/10 border border-crimson/30 flex items-center justify-center flex-shrink-0 text-crimson">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span className="font-bold text-white block">{item.title}</span>
                                        <span className="text-white/70 text-sm">{item.desc}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Qualifications;
