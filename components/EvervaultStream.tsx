
import React, { useEffect, useRef, useState } from 'react';

const EvervaultStream: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [offset, setOffset] = useState(0);
  const speedRef = useRef(60);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isPaused) return;

    const animate = (time: number) => {
      if (lastTimeRef.current) {
        const delta = (time - lastTimeRef.current) / 1000;
        setOffset((prev) => (prev - speedRef.current * delta + 10000) % 4000);
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused]);

  const CARD_COLORS = [
    'border-crimson/20 bg-crimson/5',
    'border-berry/20 bg-berry/5',
    'border-ember/20 bg-ember/5',
    'border-white/8 bg-white/3',
  ];

  const HOUSTON_ZIPS = ['Katy, TX', 'Sugar Land, TX', 'Spring, TX', 'The Woodlands, TX', 'Pearland, TX', 'Cypress, TX', 'Tomball, TX'];

  return (
    <section className="relative py-20 bg-background overflow-hidden border-t border-white/5">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <p className="text-crimson text-xs font-bold uppercase tracking-widest mb-2">Proof</p>
            <h2 className="text-2xl font-extrabold text-white">See What Happens When You Turn the Engine On</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="px-5 py-2 rounded-full bg-surface-elevated border border-white/8 text-white font-bold text-xs transition-all hover:border-crimson/40 flex items-center gap-2"
            >
              {isPaused ? (
                <>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  Resume
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                  Pause
                </>
              )}
            </button>

            <div className="px-4 py-2 rounded-full bg-surface-elevated border border-white/5 text-xs font-mono text-white/30">
              <span className="text-crimson">{Math.round(speedRef.current)}</span> px/s
            </div>
          </div>
        </div>

        {/* Stream container */}
        <div className="relative h-52 w-full rounded-[2rem] border border-white/5 bg-surface overflow-hidden">
          {/* Scanner line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-crimson to-transparent z-20 opacity-60" />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-crimson/10 z-10 blur-sm" />

          {/* Cards */}
          <div
            ref={trackRef}
            className="absolute inset-0 flex items-center gap-5 px-8 whitespace-nowrap"
            style={{ transform: `translateX(${-offset % 2400}px)`, willChange: 'transform' }}
          >
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`inline-flex flex-col justify-between shrink-0 w-52 h-36 rounded-2xl border ${CARD_COLORS[i % 4]} p-5 relative overflow-hidden`}
              >
                {/* Fake content lines */}
                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-white/70 tracking-widest uppercase">New Estimate</div>
                  <div className="h-2 w-full rounded-full bg-white/8" />
                  <div className="h-2 w-3/4 rounded-full bg-white/5" />
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-[11px] text-white/50">{HOUSTON_ZIPS[i % HOUSTON_ZIPS.length]}</div>
                  <div className="px-2 py-0.5 bg-crimson/15 border border-crimson/20 rounded-md text-[9px] text-crimson font-bold uppercase tracking-wider">Booked</div>
                </div>
                {/* Card number */}
                <span className="absolute top-3 right-4 text-[10px] font-mono text-white/15">#{String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>

          {/* Vignette fade edges */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-surface via-transparent to-surface z-10 opacity-70" />
        </div>

        {/* Removed inspired by text */}
      </div>
    </section>
  );
};

export default EvervaultStream;
