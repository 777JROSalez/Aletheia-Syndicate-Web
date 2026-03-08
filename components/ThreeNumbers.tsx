import React, { useState, useRef, useCallback, useEffect } from 'react';
import './ThreeNumbers.css';

/* ─────────────────────────────────────────────────────────
   Step data
───────────────────────────────────────────────────────── */
interface NumberStep {
    number: string;
    title: string;
    imageSrc: string;
    imageAlt: string;
    caption: string;
}

const NUMBER_STEPS: NumberStep[] = [
    {
        number: '01',
        title: 'Average HVAC Job Value',
        imageSrc: '/hiw-step1-job-value.png',
        imageAlt:
            'Whiteboard diagram showing HVAC job values: Service Repair $250–$900, Major Repair $500–$1,500, System Install $5,000–$12,000+',
        caption:
            'Most HVAC businesses generate the majority of their revenue from a small number of higher value installs and service jobs.',
    },
    {
        number: '02',
        title: 'Truck Revenue Per Day',
        imageSrc: '/hiw-step2-truck-revenue.png',
        imageAlt:
            'Whiteboard visual showing HVAC service trucks leaving a shop and arriving at homes, with a target revenue indicator of $1,500–$3,000 per truck per day',
        caption:
            'Each service truck represents payroll, fuel, insurance, and equipment. When trucks are not running, revenue stops.',
    },
    {
        number: '03',
        title: 'Customer Acquisition Cost',
        imageSrc: '/hiw-step3-cac.png',
        imageAlt:
            'Whiteboard diagram showing marketing sources — Google Ads, HomeAdvisor / Angi, Referrals, Online Listings — feeding into HVAC jobs with rising cost indicators',
        caption:
            'Many HVAC companies spend hundreds or thousands per month acquiring new customers through paid platforms.',
    },
    {
        number: '04',
        title: 'The Lead Generation Gap',
        imageSrc: '/hiw-step4-lead-gap.png',
        imageAlt:
            'Calendar visual showing empty service slots and idle technicians representing lost HVAC revenue',
        caption:
            'When new jobs are inconsistent, technicians sit idle and trucks stop producing revenue. Every empty service slot represents lost income.',
    },
    {
        number: '05',
        title: 'The HVAC Lead Engine',
        imageSrc: '/hiw-step5-lead-engine.png',
        imageAlt:
            'System diagram: Homeowners → Targeted Outreach → Conversations → Booked Service Calls → Completed HVAC Jobs',
        caption:
            'The HVAC Lead Engine creates direct conversations with homeowners in your service area and converts interest into booked appointments.',
    },
    {
        number: '06',
        title: 'Predictable Revenue Growth',
        imageSrc: '/hiw-step6-revenue-growth.png',
        imageAlt:
            'Pipeline visual showing steady flow of service calls leading to full truck schedules and consistent revenue growth month after month',
        caption:
            'When lead flow becomes consistent, trucks stay booked, technicians stay busy, and revenue becomes predictable month after month.',
    },
];

/* ─────────────────────────────────────────────────────────
   ThreeNumbers Carousel
───────────────────────────────────────────────────────── */
const ThreeNumbers: React.FC = () => {
    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState<'left' | 'right'>('right');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const total = NUMBER_STEPS.length;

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

    /* Cleanup timeout on unmount */
    useEffect(
        () => () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        },
        []
    );

    const step = NUMBER_STEPS[index];

    return (
        <section
            id="three-numbers"
            className="tn-section"
            aria-label="The 3 numbers HVAC owners care about"
        >
            {/* Background ambient glow */}
            <div className="tn-bg-glow" aria-hidden="true" />

            {/* Section header */}
            <div className="tn-header fade-up">
                <p className="tn-eyebrow">The Revenue Breakdown</p>
                <h2 className="tn-heading">
                    The 3 Numbers HVAC Owners Care About
                </h2>
                <p className="tn-sub">
                    Every HVAC company runs on three simple metrics: job value,
                    truck revenue, and cost to acquire a customer. When those
                    numbers are stable, the business grows predictably.
                </p>
            </div>

            {/* Carousel outer row */}
            <div className="tn-carousel-outer">

                {/* Left arrow */}
                <button
                    className="tn-nav tn-nav--left"
                    onClick={() => go('left')}
                    aria-label="Previous step"
                    disabled={animating}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>

                {/* Slide track */}
                <div
                    className={`tn-track ${animating
                            ? `tn-track--exit-${direction}`
                            : 'tn-track--enter'
                        }`}
                    role="region"
                    aria-live="polite"
                    aria-label={`Step ${step.number} of ${total}`}
                >
                    {/* Step label */}
                    <div className="tn-step-label">
                        <span className="tn-step-number">Step {step.number}</span>
                        <span className="tn-step-of">of {total}</span>
                    </div>

                    {/* Step title */}
                    <h3 className="tn-step-title">{step.title}</h3>

                    {/* Image frame */}
                    <div className="tn-image-frame">
                        <div className="tn-image-glow" aria-hidden="true" />
                        <img
                            src={step.imageSrc}
                            alt={step.imageAlt}
                            className="tn-image"
                            loading="lazy"
                        />
                        <div className="tn-image-overlay" aria-hidden="true" />
                    </div>

                    {/* Caption */}
                    <p className="tn-caption">{step.caption}</p>
                </div>

                {/* Right arrow */}
                <button
                    className="tn-nav tn-nav--right"
                    onClick={() => go('right')}
                    aria-label="Next step"
                    disabled={animating}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            </div>

            {/* Dot indicators */}
            <div className="tn-dots" role="tablist" aria-label="Step navigation">
                {NUMBER_STEPS.map((s, i) => (
                    <button
                        key={s.number}
                        role="tab"
                        aria-selected={i === index}
                        aria-label={`Go to step ${i + 1}: ${s.title}`}
                        className={`tn-dot ${i === index ? 'tn-dot--active' : ''}`}
                        onClick={() => {
                            if (animating) return;
                            setDirection(i > index ? 'right' : 'left');
                            setAnimating(true);
                            setTimeout(() => {
                                setIndex(i);
                                setAnimating(false);
                            }, 350);
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default ThreeNumbers;
