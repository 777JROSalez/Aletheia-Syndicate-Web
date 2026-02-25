
import React from 'react';

const STATS = [
  {
    value: '50+',
    label: 'Projects Shipped',
    sublabel: 'from MVP to enterprise',
  },
  {
    value: 'SaaS',
    label: 'Specialized Expertise',
    sublabel: 'apps, platforms & SaaS',
    gradient: true,
  },
  {
    value: '100%',
    label: 'Client Satisfaction',
    sublabel: 'zero refunds, ever',
  },
];

const StatsStrip: React.FC = () => {
  return (
    <section className="relative border-y border-white/5 bg-surface/30 backdrop-blur-md py-14 overflow-hidden">
      {/* Subtle gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-r from-crimson/3 via-transparent to-berry/3 pointer-events-none" />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center px-8 ${idx < STATS.length - 1 ? 'md:border-r md:border-white/5' : ''
                }`}
            >
              <span
                className={`text-4xl md:text-5xl font-black mb-2 ${stat.gradient ? 'text-gradient-crimson-berry' : 'text-white'
                  }`}
              >
                {stat.value}
              </span>
              <p className="text-sm font-bold text-white uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-xs text-white/35">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
