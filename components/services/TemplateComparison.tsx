import React from 'react';

const losses = [
    'Conversion optimization based on your specific audience',
    'Page layouts designed around your actual content',
    'User flows that match your sales process',
    'Performance optimization for your specific needs',
    'Brand differentiation — competitors can buy the same template',
    'SEO structure built around your target keywords',
];

const XIcon: React.FC = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-crimson flex-shrink-0 mt-0.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M15 9l-6 6M9 9l6 6" />
    </svg>
);

const TemplateComparison: React.FC = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-14 fade-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        Why Templates Fall Short
                    </h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest font-medium">
                        Understanding the limitations
                    </p>
                    <p className="text-white/60 text-base mt-4 max-w-2xl mx-auto">
                        Template marketplaces sell the promise of professional design for $49. What they actually deliver is a starting point that requires significant work to become functional, and even more work to become effective.
                    </p>
                </div>

                <div className="space-y-6 fade-up">
                    <div className="rounded-2xl border border-white/8 bg-surface p-8">
                        <h3 className="text-lg font-bold text-white mb-4">The Hidden Costs of Templates</h3>
                        <div className="space-y-4 text-white/60 leading-relaxed text-sm md:text-base">
                            <p>
                                Templates are designed to appeal to buyers, not to convert visitors. They prioritize looking good in a preview thumbnail over actually performing for a business. That hero section with the massive background video? It tanks your page speed. Those fancy animations? They distract from your call to action.
                            </p>
                            <p>
                                Customizing a template to match your brand takes longer than most people expect. Changing colors sounds simple until you realize the template uses 47 different color values and updating them means hunting through thousands of lines of code. Adding a section that was not in the original design means fighting against the template's structure.
                            </p>
                            <p>
                                Templates are built for everyone, which means they are optimized for no one. A template does not know that your customers care about pricing transparency, or that your industry requires specific trust signals, or that your sales cycle is six months long and needs nurturing content. It just gives you the same layout it gives everyone else.
                            </p>
                        </div>
                    </div>

                    <div className="fade-up">
                        <h3 className="text-base font-semibold text-white/50 uppercase tracking-widest mb-5 text-center">
                            What You Lose With Templates
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {losses.map((loss) => (
                                <div key={loss} className="flex items-start gap-3 rounded-xl border border-white/8 bg-surface/60 px-5 py-4">
                                    <XIcon />
                                    <span className="text-white/70 text-sm leading-snug">{loss}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TemplateComparison;
