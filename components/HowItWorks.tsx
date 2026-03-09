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
        title: 'Step 1 — Targeted Homeowner Identification',
        imageSrc: '/hiw-step1-current-channels.png',
        imageAlt:
            'Data map showing homeowner targeting filters: property age, square footage, zip code, and estimated HVAC system age used to build a qualified prospect list',
        caption:
            'We do not pull random contact lists. We build a targeted prospect list of homeowners in your service area — filtered by property age, square footage, and estimated HVAC system age. Every outreach starts with a qualified lead, not a cold guess.',
    },
    {
        number: '02',
        title: 'Step 2 — Personalized Cold Email, Not a Blast',
        imageSrc: '/hiw-step2-real-problem.png',
        imageAlt:
            'Email personalization diagram showing prospect name, property address, and HVAC-specific pain point inserted into each message automatically',
        caption:
            'This is not a blast-and-pray email tool. Each message is personalized — prospect name, local context, and a specific HVAC pain point relevant to their home. Messages are sent in sequences with built-in spacing so they land in inboxes, not spam folders.',
    },
    {
        number: '03',
        title: 'Step 3 — Automated Follow-Up Sequences',
        imageSrc: '/hiw-step3-lead-engine.png',
        imageAlt:
            'Automation flowchart showing three follow-up touchpoints sent over 10 days, with branching paths based on whether the prospect opened, replied, or ignored the email',
        caption:
            'Most replies come after the second or third touchpoint — not the first. The system runs a structured follow-up sequence automatically. No manual chasing. No dropped leads. Each touchpoint is spaced correctly and triggered on schedule.',
    },
    {
        number: '04',
        title: 'Step 4 — AI Reply Detection & CRM Routing',
        imageSrc: '/hiw-step4-opportunity-math.png',
        imageAlt:
            'AI classification diagram showing replies sorted into categories: interested, not interested, already booked, and auto-forward to CRM with owner notification',
        caption:
            'When a prospect replies, AI classifies the intent — interested, not now, or already served. Positive replies are flagged, routed into your pipeline, and tracked. You get notified so no warm conversation goes cold sitting in an inbox.',
    },
    {
        number: '05',
        title: 'Step 5 — Pipeline Visibility & Conversation Tracking',
        imageSrc: '/hiw-step5-predictable-pipeline.png',
        imageAlt:
            'Pipeline dashboard showing conversation stages: contacted, replied, estimate scheduled, job booked — with counts and revenue at each stage',
        caption:
            'Every conversation has a status. You can see exactly how many prospects were contacted, how many replied, how many estimates are scheduled, and how many jobs are booked. This is not marketing — it is a measurable pipeline installed inside your business.',
    },
    {
        number: '06',
        title: 'Step 6 — Conversations Become Booked Jobs',
        imageSrc: '/hiw-step6-revenue-engine.png',
        imageAlt:
            'Full pipeline diagram: targeted homeowner list flows through personalized outreach, automated follow-up, AI reply detection, CRM routing, and converts into estimate appointments and booked HVAC jobs',
        caption:
            'Warm replies become estimate calls. Estimate calls become booked installations. One outreach run to 1,000 homeowners, at typical HVAC response rates, can produce 2 to 4 booked jobs — each worth $5,000 to $12,000. Even a small lift in booked estimates can cover the full 3-month investment in a single week.',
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
                <p className="hiw-eyebrow">The Pipeline Installation</p>
                <h2 className="hiw-heading">
                    How the HVAC Lead Engine<br className="hiw-heading-break" /> Actually Works
                </h2>
                <p className="hiw-sub">
                    This is not a blast-and-pray email tool. It is a pipeline installation — six coordinated steps that identify prospects, run personalized outreach, detect positive replies, route them into your CRM, and turn conversations into booked estimate opportunities.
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

            {/* Post-mechanism CTA */}
            <div className="hiw-post-cta">
                <div className="hiw-post-cta-roi">
                    <div className="hiw-roi-block">
                        <span className="hiw-roi-number">1,000</span>
                        <span className="hiw-roi-label">Homeowners Targeted</span>
                    </div>
                    <div className="hiw-roi-arrow" aria-hidden="true">→</div>
                    <div className="hiw-roi-block">
                        <span className="hiw-roi-number">2–4</span>
                        <span className="hiw-roi-label">Booked Estimate Jobs</span>
                    </div>
                    <div className="hiw-roi-arrow" aria-hidden="true">→</div>
                    <div className="hiw-roi-block">
                        <span className="hiw-roi-number">$10K–$48K</span>
                        <span className="hiw-roi-label">Potential Revenue Added</span>
                    </div>
                </div>
                <p className="hiw-post-cta-note">
                    HVAC installs typically range from $5,000 to $12,000 per job. Even a single booked estimate — from one outreach run — can cover a meaningful portion of the 3-month investment. Most clients see full cost recovery before the engagement ends.
                </p>
                <p className="hiw-eyebrow" style={{ marginBottom: '1rem' }}>Ready to see your specific numbers?</p>
                <h3 className="hiw-post-cta-heading">
                    Book a Free 30-Minute Revenue Gap Audit
                </h3>
                <p className="hiw-post-cta-sub">
                    We will map your current lead sources, calculate where revenue is leaking, and show you exactly what a deployed pipeline looks like for your service area — before you commit to anything.
                </p>
                <a
                    href="https://calendly.com/tylertejral/hvac-revenue-gap-audit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hiw-cta-btn"
                    id="hiw-audit-cta"
                >
                    Show Me My Pipeline Numbers
                    <svg className="hiw-cta-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>
                <p className="hiw-post-cta-fine">
                    No pitch. No pressure. Just a diagnostic built around your market.
                </p>
            </div>

        </section>
    );
};

export default HowItWorks;
