import React from 'react';

const HvacMoney: React.FC = () => {
    return (
        <section className="relative py-24 bg-surface border-t border-white/5">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <p className="text-crimson text-sm font-bold uppercase tracking-widest mb-3">Where HVAC companies actually make money</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-6">
                        You know the math.<br />
                        We built this system around it.
                    </h2>
                    <p className="text-xl text-white/70">
                        Our engine targets all three, especially install estimate opportunities.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Service Calls */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 ring-1 ring-white/5 flex flex-col group transition-all hover:ring-white/10 hover:shadow-lg hover:bg-surface-elevated/60">
                        <div className="h-48 overflow-hidden relative">
                            <img
                                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2670"
                                alt="Diagnostic tool on a thermostat"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div className="p-8 flex-1">
                            <h3 className="text-2xl font-serif font-bold text-white mb-3">Service calls.</h3>
                            <p className="text-white/70 text-sm leading-relaxed">
                                This is your lower ticket cash flow. It keeps the trucks moving.
                            </p>
                        </div>
                    </div>

                    {/* Repairs */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 ring-1 ring-white/5 flex flex-col group transition-all hover:ring-white/10 hover:shadow-lg hover:bg-surface-elevated/60">
                        <div className="h-48 overflow-hidden relative">
                            <img
                                src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&q=80&w=2670"
                                alt="Hands replacing an HVAC component"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div className="p-8 flex-1">
                            <h3 className="text-2xl font-serif font-bold text-white mb-3">Repairs.</h3>
                            <p className="text-white/70 text-sm leading-relaxed">
                                This is your mid ticket profit.
                            </p>
                        </div>
                    </div>

                    {/* Full System */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 ring-1 ring-white/5 flex flex-col group relative transition-all hover:ring-amethyst/30 hover:shadow-[0_0_30px_rgba(151,101,192,0.15)] hover:bg-surface-elevated/80">
                        <div className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur text-crimson text-xs font-bold px-3 py-1.5 rounded-full border border-crimson/30">
                            Primary Focus
                        </div>
                        <div className="h-48 overflow-hidden relative">
                            <img
                                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2670"
                                alt="Brand new condenser unit on a concrete pad"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div className="p-8 flex-1">
                            <h3 className="text-2xl font-serif font-bold text-white mb-3">Full system replacements.</h3>
                            <p className="text-white/70 text-sm leading-relaxed">
                                This is your high ticket margin.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HvacMoney;
