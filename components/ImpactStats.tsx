
import React from 'react';

const STATS = [
  {
    value: '22+',
    label: 'Booked Estimates',
    body: 'Guaranteed in your first 30 days or we work for free.',
    gradient: 'text-gradient-crimson-ember',
  },
  {
    value: '$0',
    label: 'Retainer Risk',
    body: 'If we fall short of 22 booked leads, you don\'t pay us our retainer for the next month.',
    gradient: '',
  },
  {
    value: '100%',
    label: 'Exclusive Leads',
    body: 'Every single lead we generate belongs to you. Zero shared leads. Zero racing to the bottom.',
    gradient: 'text-gradient-crimson-berry',
  },
  {
    value: '7-10',
    label: 'Days to Launch',
    body: 'From onboarding to your first booked estimate dropping into your calendar.',
    gradient: '',
  },
];

const ImpactStats: React.FC = () => {
  return (
    <section className="py-28 bg-background overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-crimson/5 blur-[100px] rounded-full" />
      </div>

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-32">
            <p className="text-crimson text-sm font-bold uppercase tracking-widest">Guaranteed Results</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              The "We Eat The Risk"<br />Guarantee
            </h2>
            <div className="w-14 h-1 bg-gradient-to-r from-crimson to-berry rounded-full" />
            <p className="text-base text-white/50 leading-relaxed max-w-sm">
              You're tired of marketing agencies over-promising and under-delivering. So are we. That's why we put our money where our mouth is: <b>If we don't hit 22 booked leads in 30 days, we work for free until we do.</b> No hidden clauses. No BS.
            </p>
            <button className="inline-flex items-center gap-2 rounded-full bg-crimson/10 border border-crimson/20 px-6 py-3 text-sm font-bold text-crimson hover:bg-crimson hover:text-white transition-all duration-300">
              Book Your Free 15-Minute HVAC Revenue Gap Audit
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          {/* Right: 2×2 stat grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="group p-8 rounded-3xl border border-white/5 bg-surface-elevated hover:bg-royal hover:border-crimson/20 transition-all duration-400 cursor-default"
              >
                <span
                  className={`text-4xl md:text-5xl font-black block mb-3 leading-none ${stat.gradient || 'text-white'
                    }`}
                >
                  {stat.value}
                </span>
                <p className="text-white font-bold text-sm mb-2">{stat.label}</p>
                <p className="text-white/40 text-xs leading-relaxed">{stat.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
