
import React from 'react';

const TestimonialSingle: React.FC = () => {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[300px] bg-crimson/6 blur-[120px] rounded-full pointer-events-none -z-0" />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-4xl text-center relative z-10">
        {/* Large decorative quote mark */}
        <div className="flex justify-center mb-8">
          <svg className="w-14 h-14 text-crimson/25" fill="currentColor" viewBox="0 0 40 40">
            <path d="M11.667 20H6.667C6.667 13.373 11.707 8 18.333 8v3.333c-3.69 0-6.666 3.432-6.666 8.334zM25 20h-5c0-6.627 5.04-12 11.667-12v3.333C28.023 11.333 25 14.765 25 19.667V32h-8.333V20zm-13.333 0V32H3.333V20h8.334z" />
          </svg>
        </div>

        {/* Blockquote */}
        <blockquote className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-10 tracking-tight">
          "We hit our 30-day target in just 14 days.{' '}
          <br className="hidden md:block" />
          This engine is the{' '}
          <span className="text-gradient-crimson-ember">real deal."</span>
        </blockquote>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Attribution */}
        <div className="space-y-1">
          <p className="text-lg font-bold text-white">David Marshall</p>
          <p className="text-white/45 text-sm">Owner · Marshall HVAC Services</p>
        </div>

        {/* Divider */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-crimson/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-crimson/40" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-crimson/40" />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSingle;
