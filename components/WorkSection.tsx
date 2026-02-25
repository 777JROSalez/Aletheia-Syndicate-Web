
import React, { useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Racing to the Bottom',
    excerpt: 'Cutting prices just to win a job against five other contractors on HomeAdvisor.',
    industry: 'Profit Killer',
    serviceType: 'Shared Leads',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=900&h=620'
  },
  {
    id: '2',
    title: 'Tire-Kickers',
    excerpt: 'Wasting hours calling back people who just want free advice over the phone.',
    industry: 'Time Waster',
    serviceType: 'Low Intent',
    image: 'https://images.unsplash.com/photo-1590496794008-383c8070b257?auto=format&fit=crop&q=80&w=900&h=620'
  },
  {
    id: '3',
    title: 'Unpredictable Revenue',
    excerpt: 'Not knowing where the next substantial install job is coming from in the shoulder season.',
    industry: 'Growth Blocker',
    serviceType: 'Idle Trucks',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=900&h=620'
  }
];

const WorkSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const scrollToIndex = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, PROJECTS.length - 1));
    setCurrentIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement;
    if (card) {
      track.scrollTo({ left: card.offsetLeft - 32, behavior: 'smooth' });
    }
  }, []);

  const prev = () => scrollToIndex(currentIndex - 1);
  const next = () => scrollToIndex(currentIndex + 1);

  // Drag handlers
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = false;
    startX.current = e.pageX - (trackRef.current?.offsetLeft ?? 0);
    scrollLeft.current = trackRef.current?.scrollLeft ?? 0;
    trackRef.current!.style.cursor = 'grabbing';
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) isDragging.current = true;
    trackRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const onMouseUp = () => {
    if (trackRef.current) trackRef.current.style.cursor = 'grab';
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  };

  return (
    <section id="work" className="py-28 bg-background relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-crimson/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <p className="text-crimson text-sm font-bold uppercase tracking-widest mb-3">The Problem</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">The March "Shoulder Season"<br />is here. Are your trucks<br />sitting idle?</h2>
            <p className="text-white/50 text-lg mt-3 max-w-md">Most HVAC companies rely on word-of-mouth or buy shared leads that are sold to 5 other competitors.</p>
          </div>
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-sm font-bold text-crimson hover:text-ember transition-colors group shrink-0"
          >
            Stop Relying on Shared Leads
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Carousel Track — full bleed */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto pb-4 px-4 sm:px-6 lg:px-8 cursor-grab select-none scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        onMouseDown={onMouseDown}
      >
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="group relative shrink-0 w-[80vw] sm:w-[560px] rounded-3xl overflow-hidden border border-white/5 bg-surface"
            style={{ minHeight: '360px' }}
          >
            {/* Image */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                draggable={false}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <div className="flex gap-2 mb-4">
                <span className="px-3 py-1 rounded-full border border-crimson/30 bg-crimson/15 text-xs font-semibold text-crimson backdrop-blur-sm">
                  {project.serviceType}
                </span>
                <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-white/60 backdrop-blur-sm">
                  {project.industry}
                </span>
              </div>
              <h3 className="text-3xl font-extrabold text-white mb-2 tracking-tight">{project.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed max-w-md">{project.excerpt}</p>

              {/* Hover CTA */}
              <div className="mt-5 flex items-center gap-2 text-crimson font-bold text-sm opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                Fix This Issue
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>

            {/* Corner number */}
            <div className="absolute top-6 right-6 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <span className="text-xs font-bold text-white/60">0{idx + 1}</span>
            </div>
          </article>
        ))}

        {/* Trailing spacer */}
        <div className="shrink-0 w-4" />
      </div>

      {/* Arrows + Pagination */}
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl mt-8 flex items-center justify-between">
        {/* Dot indicators */}
        <div className="flex gap-2">
          {PROJECTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`transition-all duration-300 rounded-full ${idx === currentIndex
                ? 'w-8 h-2.5 bg-crimson'
                : 'w-2.5 h-2.5 bg-white/15 hover:bg-white/30'
                }`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow buttons */}
        <div className="flex gap-3">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="w-12 h-12 rounded-full border border-white/10 bg-surface-elevated flex items-center justify-center text-white/60 hover:text-white hover:border-crimson/50 hover:bg-crimson/10 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous project"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            disabled={currentIndex === PROJECTS.length - 1}
            className="w-12 h-12 rounded-full bg-crimson flex items-center justify-center text-white hover:bg-ember transition-all duration-200 shadow-crimson-glow hover:shadow-ember-glow disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next project"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
