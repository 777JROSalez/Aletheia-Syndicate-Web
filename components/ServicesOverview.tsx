
import React from 'react';

const SERVICES = [
  {
    number: '01',
    title: 'Exclusive Leads',
    description:
      'Never shared with another contractor. When a lead comes in, it belongs 100% to you, giving you the best chance to close.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    features: ['Zero Competition', 'Higher Close Rates', 'Real-Time Delivery', 'Houston Territory Locked'],
  },
  {
    number: '02',
    title: 'High Intent',
    description:
      'Homeowners actively searching to fix or replace their A/C units before the summer heat wave hits Houston.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ['Direct Search Traffic', 'Pre-qualified Forms', 'Motivated Homeowners', 'High-Ticket Installs'],
  },
  {
    number: '03',
    title: 'Rapid Deployment',
    description:
      'Our proprietary engine drops booked estimates straight into your calendar within the first 7 to 10 days.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
    features: ['Plug & Play System', 'Fast Go-Live', 'Automated Follow-Up', 'Instant Notifications'],
  },
];

const ServicesOverview: React.FC = () => {
  return (
    <section id="services" className="py-28 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-berry/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section heading */}
        <div className="mb-20 max-w-2xl">
          <p className="text-crimson text-sm font-bold uppercase tracking-widest mb-3">The Solution</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Own your territory.<br />We bring the estimates.
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-crimson to-berry rounded-full" />
        </div>

        {/* Sticky stacking cards */}
        <div className="space-y-6" style={{ paddingBottom: '120px' }}>
          {SERVICES.map((service, idx) => (
            <div
              key={service.title}
              className="sticky"
              style={{ top: `${88 + idx * 40}px` }}
            >
              <div className="group mx-auto max-w-5xl rounded-[2rem] border border-white/6 bg-surface-elevated p-8 md:p-12 transition-all duration-500 hover:border-crimson/30 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(209,49,74,0.08)]">
                <div className="flex flex-col lg:flex-row gap-10 items-start">
                  {/* Left column */}
                  <div className="flex-1 space-y-6">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-crimson/10 text-crimson group-hover:bg-crimson group-hover:text-white transition-all duration-400">
                      {service.icon}
                    </div>

                    <div className="space-y-3">
                      <span className="text-white/20 font-black text-5xl tabular-nums leading-none">{service.number}</span>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{service.title}</h3>
                      <p className="text-base text-white/50 leading-relaxed max-w-lg">{service.description}</p>
                    </div>

                    {/* Features grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {service.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-3 text-white/60">
                          <div className="w-1.5 h-1.5 rounded-full bg-crimson flex-shrink-0 shadow-[0_0_6px_rgba(209,49,74,0.8)]" />
                          <span className="text-sm font-medium">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA link */}
                    <button className="group/btn flex items-center gap-2 text-crimson font-bold text-sm hover:text-ember transition-colors duration-200 pt-2">
                      View How It Works
                      <svg
                        className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Right: visual accent */}
                  <div className="hidden lg:flex items-center justify-center w-48 h-48 rounded-3xl border border-white/5 bg-black/20 flex-shrink-0">
                    <div className="text-white/5 group-hover:text-crimson/15 transition-colors duration-500 scale-150">
                      {service.icon}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
