
import React from 'react';

const STEPS = [
  {
    id: '01',
    title: 'Hyper-Local Ad Deployment',
    text: 'We launch proven ad sets across Facebook, Instagram, and Google restricting the radius to high-value Houston zip codes.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Automated Outbound & Follow-Up',
    text: 'We hit local homeowners with an irresistible seasonal offer and chase them down with automated SMS/email sequences until they book.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Direct to Your Calendar',
    text: 'We pre-qualify the lead and drop the booked estimate straight into your calendar. You just quote it and close it.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const ProcessTeaser: React.FC = () => {
  return (
    <section className="py-24 bg-surface/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-crimson/2 to-transparent pointer-events-none" />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-crimson text-sm font-bold uppercase tracking-widest mb-3">The Mechanism</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            How Your "Always-On" Lead Engine Works
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step, idx) => (
            <div
              key={step.id}
              className="group relative p-8 rounded-3xl border border-white/5 bg-background overflow-hidden transition-all duration-500 hover:-translate-y-1.5 cursor-default"
            >
              {/* Hover gradient fill */}
              <div className="absolute inset-0 bg-gradient-to-br from-crimson to-berry opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />

              {/* Connecting line (desktop) */}
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 right-0 w-5 h-px bg-white/10 z-10 translate-x-full" />
              )}

              <div className="relative z-10 space-y-5">
                {/* Number badge */}
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-white/10 text-crimson group-hover:bg-white/10 group-hover:text-white group-hover:border-white/20 transition-all duration-300 font-black text-sm">
                    {step.id}
                  </span>
                  <div className="text-crimson group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white">{step.title}</h3>
                <p className="text-sm text-white/50 group-hover:text-white/85 leading-relaxed transition-colors duration-300">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <button className="inline-flex items-center gap-3 rounded-full bg-crimson px-8 py-4 text-sm font-bold text-white shadow-crimson-glow hover:bg-ember hover:shadow-ember-glow transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]">
            Book Your Free 15-Minute HVAC Revenue Gap Audit
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessTeaser;
