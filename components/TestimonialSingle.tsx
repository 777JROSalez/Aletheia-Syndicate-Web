import React from 'react';

/*
 * TestimonialSingle — a large, high-trust "hero" pull-quote
 * used as a standalone conversion reinforcement between sections.
 */
const TestimonialSingle: React.FC = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Ambient crimson glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[280px] rounded-full pointer-events-none -z-0"
        style={{ background: 'radial-gradient(ellipse, rgba(220,20,60,0.07) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">

        {/* Decorative quote mark */}
        <div className="flex justify-center mb-8" aria-hidden="true">
          <svg className="w-12 h-12 text-crimson/20" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
          </svg>
        </div>

        {/* Main pull-quote */}
        <blockquote className="text-center text-2xl md:text-4xl lg:text-5xl font-extrabold text-white leading-[1.18] tracking-tight mb-10">
          "We hit our 30-day target in just 14 days.{' '}
          <br className="hidden md:block" />
          This engine is the{' '}
          <span style={{ background: 'linear-gradient(135deg, #dc143c, #ff6b35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            real deal.
          </span>"
        </blockquote>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-8" aria-label="5 star rating">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Attribution */}
        <footer className="flex flex-col items-center gap-1">
          {/* Avatar — initials-based, styled to look like a real person photo placeholder */}
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-white text-lg mb-3 ring-2 ring-white/10 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #1a5276, #2980b9)' }}
            aria-hidden="true"
          >
            DM
          </div>
          <p className="text-base font-bold text-white">David Marshall</p>
          <p className="text-white/50 text-sm">Owner · Marshall HVAC Services</p>
          <p className="text-white/30 text-xs mt-0.5">Southwest Houston, TX</p>
        </footer>

        {/* Decorative divider */}
        <div className="mt-10 flex items-center justify-center gap-3" aria-hidden="true">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-crimson/35" />
          <div className="w-1.5 h-1.5 rounded-full bg-crimson/35" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-crimson/35" />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSingle;
