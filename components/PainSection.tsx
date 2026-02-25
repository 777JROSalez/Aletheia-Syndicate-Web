import React from 'react';

const PainSection: React.FC = () => {
    return (
        <section id="problem" className="relative py-24 bg-background">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white">
                            March is here. The shoulder season is the hardest time of the year to keep trucks running.
                        </h2>
                        <div className="space-y-4 text-white/70 leading-relaxed text-lg">
                            <p>
                                You rely on referrals, but they are unpredictable. You buy shared leads, but you end up racing three other companies to the bottom on price. You tried ads, but the cost per lead ate your margin before you even ran a follow-up.
                            </p>
                            <p>
                                Your dispatch board has gaps. You have technicians waiting for calls.
                            </p>
                            <p className="font-semibold text-white/90">
                                You need a predictable way to put your team in front of homeowners who need service now. You need a system that works before the summer heat hits.
                            </p>
                        </div>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 hidden lg:block">
                        <img
                            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2670"
                            alt="Technician checking dispatch board on phone"
                            className="w-full h-[400px] object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-plum/60 to-amethyst/10 mix-blend-overlay"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PainSection;
