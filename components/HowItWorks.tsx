import React, { useState, useRef, useCallback, useEffect } from 'react';
import './HowItWorks.css';

/* ─────────────────────────────────────────────────────────
   Step data
───────────────────────────────────────────────────────── */
interface WalkthroughStep {
    number: string;
    title: string;
    imageSrc: string;
    imageAlt: string;
    caption: string;
}

const STEPS: WalkthroughStep[] = [
    {
        number: '01',
        title: 'How Most HVAC Companies Get Customers Today',
        imageSrc: '/hiw-step1-current-channels.png',
        imageAlt:
            'Diagram showing HVAC companies relying on referrals, Google Search, HomeAdvisor, Yelp, past customers, and social media — sources they do not control',
        caption:
            'Most HVAC companies rely on referrals, search platforms, and lead marketplaces they do not control. This creates unpredictable lead flow and inconsistent work schedules.',
    },
    {
        number: '02',
        title: 'The Real Revenue Problem',
        imageSrc: '/hiw-step2-real-problem.png',
        imageAlt:
            'Diagram showing seasonal swings, leaking pipelines, technicians sitting idle, and empty service calendars representing lost HVAC revenue',
        caption:
            'Every empty service slot represents lost revenue. Slow weeks, seasonal swings, and expensive lead platforms create instability for HVAC companies.',
    },
    {
        number: '03',
        title: 'The HVAC Lead Engine',
        imageSrc: '/hiw-step3-lead-engine.png',
        imageAlt:
            'Four-stage diagram: Lead Identification & Enrichment, Personalized Cold Email Outreach, Reply & Booking Management, New HVAC Jobs',
        caption:
            'Our system identifies homeowners, launches personalized outreach, manages replies, and converts conversations into service opportunities.',
    },
    {
        number: '04',
        title: 'The Opportunity Math',
        imageSrc: '/hiw-step4-opportunity-math.png',
        imageAlt:
            'Funnel diagram showing 1,000 outreach emails turning into replies, conversations, appointments, and 2–4 completed HVAC jobs worth $5,000–$12,000 each',
        caption:
            'Even a small number of booked appointments can produce significant revenue. HVAC installs often range between $5,000 and $12,000.',
    },
    {
        number: '05',
        title: 'The Predictable HVAC Pipeline',
        imageSrc: '/hiw-step5-predictable-pipeline.png',
        imageAlt:
            'Pipeline diagram showing diversified lead sources feeding into consistent service calls and full technician schedules',
        caption:
            'Instead of depending on unpredictable referrals, the system creates a consistent flow of opportunities that keeps trucks running and technicians booked.',
    },
    {
        number: '06',
        title: 'From Volatile Leads to Predictable Growth',
        imageSrc: '/hiw-step6-revenue-engine.png',
        imageAlt:
            'Full revenue engine diagram: volatile lead sources transition to the HVAC Lead Engine system, delivering a predictable pipeline and revenue growth',
        caption:
            'The goal is simple: replace unstable lead sources with a structured system that generates predictable service conversations and revenue growth.',
    },
];

/* ─────────────────────────────────────────────────────────
   HowItWorks Carousel
───────────────────────────────────────────────────────── */
const HowItWorks: React.FC = () => {
    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState<'left' | 'right'>('right');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const total = STEPS.length;

    const go = useCallback(
        (dir: 'left' | 'right') => {
            if (animating) return;
            setDirection(dir);
            setAnimating(true);
            timeoutRef.current = setTimeout(() => {
                setIndex((prev) => {
                    if (dir === 'right') return (prev + 1) % total;
                    return (prev - 1 + total) % total;
                });
                setAnimating(false);
            }, 350);
        },
        [animating, total]
    );

    /* Keyboard navigation */
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') go('right');
            if (e.key === 'ArrowLeft') go('left');
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [go]);

    /* Cleanup timeout on unmount */
    useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

    const step = STEPS[index];

    return (
        <section id="how-it-works" className="hiw-section" aria-label="How the HVAC Lead Engine works">

            {/* Background ambient glow */}
            <div className="hiw-bg-glow" aria-hidden="true" />

            {/* Section header */}
            <div className="hiw-header fade-up">
                <p className="hiw-eyebrow">The Mechanism</p>
                <h2 className="hiw-heading">
                    How the HVAC Lead Engine<br className="hiw-heading-break" /> Actually Works
                </h2>
                <p className="hiw-sub">
                    A step-by-step breakdown of how we turn targeted outreach into booked HVAC jobs and predictable monthly revenue.
                </p>
            </div>

            {/* Carousel outer row */}
            <div className="hiw-carousel-outer">

                {/* Left arrow */}
                <button
                    className="hiw-nav hiw-nav--left"
                    onClick={() => go('left')}
                    aria-label="Previous step"
                    disabled={animating}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>

                {/* Slide track */}
                <div
                    className={`hiw-track ${animating ? `hiw-track--exit-${direction}` : 'hiw-track--enter'}`}
                    role="region"
                    aria-live="polite"
                    aria-label={`Step ${step.number} of ${total}`}
                >
                    {/* Step label */}
                    <div className="hiw-step-label">
                        <span className="hiw-step-number">Step {step.number}</span>
                        <span className="hiw-step-of">of {total}</span>
                    </div>

                    {/* Step title */}
                    <h3 className="hiw-step-title">{step.title}</h3>

                    {/* Image frame */}
                    <div className="hiw-image-frame">
                        <div className="hiw-image-glow" aria-hidden="true" />
                        <img
                            src={step.imageSrc}
                            alt={step.imageAlt}
                            className="hiw-image"
                            loading="lazy"
                        />
                        <div className="hiw-image-overlay" aria-hidden="true" />
                    </div>

                    {/* Caption */}
                    <p className="hiw-caption">{step.caption}</p>
                </div>

                {/* Right arrow */}
                <button
                    className="hiw-nav hiw-nav--right"
                    onClick={() => go('right')}
                    aria-label="Next step"
                    disabled={animating}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            </div>

            {/* Dot indicators */}
            <div className="hiw-dots" role="tablist" aria-label="Step navigation">
                {STEPS.map((s, i) => (
                    <button
                        key={s.number}
                        role="tab"
                        aria-selected={i === index}
                        aria-label={`Go to step ${i + 1}: ${s.title}`}
                        className={`hiw-dot ${i === index ? 'hiw-dot--active' : ''}`}
                        onClick={() => {
                            if (animating) return;
                            setDirection(i > index ? 'right' : 'left');
                            setAnimating(true);
                            setTimeout(() => { setIndex(i); setAnimating(false); }, 350);
                        }}
                    />
                ))}
            </div>

        </section>
    );
};

export default HowItWorks;
