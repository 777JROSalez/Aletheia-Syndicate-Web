import React from 'react';

const HowItWorks: React.FC = () => {
    return (
        <section id="how-it-works" className="relative py-24 bg-background">
            <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">
                        Here is exactly how our system works.
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Step 1 */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md border border-white/10 ring-1 ring-white/5 rounded-2xl p-8 relative overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-lg">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-crimson to-amethyst opacity-80 group-hover:opacity-100 transition-opacity"></div>
                        <div className="text-7xl font-sans font-black text-white/[0.03] mb-6 absolute -bottom-4 -right-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/[0.05]">01</div>
                        <h3 className="text-xl font-serif font-bold text-white mb-4 relative z-10 flex items-center gap-3">
                            <span className="text-gold text-sm font-sans tracking-widest hidden sm:inline-block">I.</span> Targeted Outreach
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed relative z-10">
                            We use hyper-local cold email outreach to target property managers and decision makers in the Houston area. We layer in targeted ads when needed to capture active homeowner intent. We build a landing page that captures attention and forces a decision.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md border border-white/10 ring-1 ring-white/5 rounded-2xl p-8 relative overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-lg">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amethyst to-crimson opacity-80 group-hover:opacity-100 transition-opacity"></div>
                        <div className="text-7xl font-sans font-black text-white/[0.03] mb-6 absolute -bottom-4 -right-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/[0.05]">02</div>
                        <h3 className="text-xl font-serif font-bold text-white mb-4 relative z-10 flex items-center gap-3">
                            <span className="text-gold text-sm font-sans tracking-widest hidden sm:inline-block">II.</span> Automated Follow-Up
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed relative z-10">
                            We run the follow up and pipeline automation for you. If you already use a CRM, we plug in. If not, we can run it inside our system and migrate you into GoHighLevel when ready.
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-surface-elevated/40 backdrop-blur-md border border-white/10 ring-1 ring-white/5 rounded-2xl p-8 relative overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-lg">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-crimson to-gold opacity-80 group-hover:opacity-100 transition-opacity"></div>
                        <div className="text-7xl font-sans font-black text-white/[0.03] mb-6 absolute -bottom-4 -right-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/[0.05]">03</div>
                        <h3 className="text-xl font-serif font-bold text-white mb-4 relative z-10 flex items-center gap-3">
                            <span className="text-gold text-sm font-sans tracking-widest hidden sm:inline-block">III.</span> Booked Estimates
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed relative z-10">
                            This books estimates directly into your calendar. All you do is prepare for the service call.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
