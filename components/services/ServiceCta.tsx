import React from 'react';

const ServiceCta: React.FC = () => {
    return (
        <section id="cta" className="py-24 px-6">
            <div className="max-w-3xl mx-auto fade-up">
                <div className="relative rounded-3xl overflow-hidden p-12 text-center border border-crimson/20">
                    {/* Gradient background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-crimson-dark/60 via-background to-berry/10 pointer-events-none" />
                    {/* Glow orbs */}
                    <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-crimson/20 blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-berry/15 blur-3xl pointer-events-none" />

                    <div className="relative">
                        <p className="text-crimson text-sm font-semibold uppercase tracking-widest mb-4">
                            Ready to start your project?
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                            Let's build a website that<br />actually works for your business.
                        </h2>
                        <p className="text-white/60 text-base mb-10 max-w-lg mx-auto leading-relaxed">
                            Let's discuss how we can help bring your vision to life. No templates, no guesswork — just strategic design built around your goals.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-ember shadow-crimson-glow hover:shadow-ember-glow hover:scale-[1.03] active:scale-[0.98]">
                                Start a Project
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </button>
                            <button className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/30">
                                View Past Work
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceCta;
