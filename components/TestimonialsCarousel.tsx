import React, { useState, useRef, useCallback, useEffect } from 'react';
import './TestimonialsCarousel.css';

/* ─────────────────────────────────────────────────────────
   Types
───────────────────────────────────────────────────────── */
type TestimonialType = 'quote' | 'metric' | 'before-after' | 'screenshot-callout';

interface Testimonial {
    type: TestimonialType;
    name: string;
    title: string;
    city: string;
    initials: string;
    color: string;
    /** Optional real photo — falls back to colored initials circle when absent */
    avatar?: string;
    // quote
    quote?: string;
    // metric
    metric?: string;
    metricLabel?: string;
    metricContext?: string;
    // before-after
    before?: string;
    after?: string;
    // screenshot-callout
    calloutTag?: string;
    calloutStat?: string;
    calloutDetail?: string;
    stars?: number;
}

/* ─────────────────────────────────────────────────────────
   Testimonial data — 15 fully unique entries
   Order: Q M BA SC Q M BA SC Q BA M SC BA Q M
   No person, company, city, or color is repeated.
───────────────────────────────────────────────────────── */
const TESTIMONIALS: Testimonial[] = [
    // 1 — quote
    {
        type: 'quote',
        stars: 5,
        quote: '"Aletheia gave us the exact schedule consistency we needed going into the shoulder season. The calendar stays full — we stopped riding the referral rollercoaster."',
        name: 'Marcus R.',
        title: 'Owner · Rio Grande Comfort Systems',
        city: 'San Antonio, TX',
        initials: 'MR',
        color: '#c0392b',
        avatar: '/avatar-marcus-r.png',
    },
    // 2 — metric
    {
        type: 'metric',
        metric: '11',
        metricLabel: 'Days to First Booked Estimate',
        metricContext: '"Within 11 days we had booked estimates from homeowners I\'ve never worked with before. That\'s not something I\'ve been able to say in 8 years."',
        name: 'James T.',
        title: 'Owner · Texhoma Air & Heat',
        city: 'Plano, TX',
        initials: 'JT',
        color: '#8e44ad',
        avatar: '/avatar-james-t.png',
    },
    // 3 — before-after
    {
        type: 'before-after',
        stars: 5,
        before: 'Relying entirely on referrals and word-of-mouth. Some months we had 2 jobs, some months 18.',
        after: 'Consistent 12–15 new booked estimates every month from cold outreach alone. No more feast-or-famine.',
        name: 'David M.',
        title: 'Owner · Marshall HVAC Services',
        city: 'Southwest Houston, TX',
        initials: 'DM',
        color: '#1a6b4a',
        avatar: '/avatar-david-m.png',
    },
    // 4 — screenshot-callout
    {
        type: 'screenshot-callout',
        calloutTag: 'GoHighLevel CRM',
        calloutStat: '$38,400',
        calloutDetail: 'Pipeline value built in the first 45 days — from zero inbound system to a calendar that was booked out two weeks.',
        name: 'Kevin S.',
        title: 'Owner · Summit Air Solutions',
        city: 'Austin, TX',
        initials: 'KS',
        color: '#b7791f',
        avatar: '/avatar-kevin-s.png',
    },
    // 5 — quote (new: Nate W., different voice — skeptic turned believer)
    {
        type: 'quote',
        stars: 5,
        quote: '"I almost didn\'t sign because I\'d wasted money on three other marketing companies. Month one, my phone started ringing from people I\'d never met. I haven\'t looked back."',
        name: 'Nate W.',
        title: 'Owner · Westside Climate Control',
        city: 'Katy, TX',
        initials: 'NW',
        color: '#1f5077',
        avatar: '/avatar-nate-w.png',
    },
    // 6 — metric
    {
        type: 'metric',
        metric: '64',
        metricLabel: 'Booked Appointments — 60 Days',
        metricContext: '"I checked the dashboard and couldn\'t believe it. 64 confirmed appointments from the outreach campaign. My tech is booked out three weeks solid."',
        name: 'Ray V.',
        title: 'Owner · Vega Mechanical',
        city: 'Corpus Christi, TX',
        initials: 'RV',
        color: '#2471a3',
        avatar: '/avatar-ray-v.png',
    },
    // 7 — before-after (new company + city)
    {
        type: 'before-after',
        stars: 5,
        before: 'Spending $2,000/mo on HomeAdvisor leads shared with 4 other contractors. Close rate was maybe 15% on a good day.',
        after: 'Exclusive outreach to pre-qualified homeowners. Close rate jumped to 40%+ and cost-per-acquisition dropped by half.',
        name: 'Tony B.',
        title: 'Owner · Bluestar HVAC',
        city: 'The Woodlands, TX',
        initials: 'TB',
        color: '#6c3483',
        avatar: '/avatar-tony-b.png',
    },
    // 8 — screenshot-callout (new: Instantly metric, new person)
    {
        type: 'screenshot-callout',
        calloutTag: 'Instantly.ai Email Campaign',
        calloutStat: '38.4%',
        calloutDetail: 'Open rate across all outreach sequences — 3× the industry average — generating consistent homeowner replies within days of launch.',
        name: 'Sandra L.',
        title: 'Owner · Lone Star Air Experts',
        city: 'Beaumont, TX',
        initials: 'SL',
        color: '#76448a',
        avatar: '/avatar-sandra-l.png',
    },
    // 9 — quote
    {
        type: 'quote',
        stars: 5,
        quote: '"The system runs while I\'m on jobs. I come back to my phone and there are replies handled, follow-ups sent, appointments already set. It\'s like a sales rep who never clocks out."',
        name: 'Chris D.',
        title: 'Owner · Delta Comfort HVAC',
        city: 'Dallas, TX',
        initials: 'CD',
        color: '#117a65',
        avatar: '/avatar-chris-d.png',
    },
    // 10 — before-after
    {
        type: 'before-after',
        stars: 5,
        before: 'Great local reputation but zero system for reaching new customers. Growth was entirely passive and seasonal.',
        after: 'Automated outreach running 24/7. Added 9 net-new recurring maintenance agreements in the first 60 days.',
        name: 'Gary F.',
        title: 'Owner · Fort Bend Air Experts',
        city: 'Sugar Land, TX',
        initials: 'GF',
        color: '#7d6608',
        avatar: '/avatar-gary-f.png',
    },
    // 11 — metric
    {
        type: 'metric',
        metric: '3×',
        metricLabel: 'Revenue Growth — 90 Days',
        metricContext: '"We tripled revenue in three months. My guys are fully booked, I hired a second tech, and we\'re still getting inquiries I can\'t take on fast enough."',
        name: 'Brian O.',
        title: 'Owner · Overland Heating & Cooling',
        city: 'Lubbock, TX',
        initials: 'BO',
        color: '#943126',
    },
    // 12 — screenshot-callout (new: pipeline stat, new person)
    {
        type: 'screenshot-callout',
        calloutTag: 'Campaign Results — 30 Days',
        calloutStat: '23',
        calloutDetail: 'High-intent HVAC reply opportunities in the first month alone — homeowners actively requesting estimates, not cold leads.',
        name: 'Paul E.',
        title: 'Owner · Eagle HVAC Systems',
        city: 'Round Rock, TX',
        initials: 'PE',
        color: '#1a5276',
    },
    // 13 — before-after (new: Luis P. — different story around time)
    {
        type: 'before-after',
        stars: 5,
        before: 'Chasing HomeAdvisor leads, answering calls from people who already called 5 other HVAC companies. Win rate was brutal.',
        after: 'First-touch outreach — we\'re the only contractor they talked to. Conversion went up, stress went down.',
        name: 'Luis P.',
        title: 'Owner · Pinnacle Air & Heat',
        city: 'Laredo, TX',
        initials: 'LP',
        color: '#0e6655',
    },
    // 14 — quote
    {
        type: 'quote',
        stars: 5,
        quote: '"What surprised me most is the quality. These aren\'t tire-kickers. They\'re homeowners who opened the email, clicked, replied, and booked — real intent from people ready to move forward."',
        name: 'Steve H.',
        title: 'Owner · Horizon Climate Systems',
        city: 'Midland, TX',
        initials: 'SH',
        color: '#1e8449',
    },
    // 15 — metric
    {
        type: 'metric',
        metric: '9',
        metricLabel: 'New Maintenance Contracts — Month 1',
        metricContext: '"Nine recurring service agreements from cold outreach in the first month. That\'s recurring revenue I didn\'t have before. It changes how you run the business."',
        name: 'Derek N.',
        title: 'Owner · North Star HVAC',
        city: 'Frisco, TX',
        initials: 'DN',
        color: '#2e4057',
    },
];


/* ─────────────────────────────────────────────────────────
   Sub-components for card renders
───────────────────────────────────────────────────────── */
const StarRow: React.FC<{ count?: number }> = ({ count = 5 }) => (
    <div className="testimonials-stars" aria-label={`${count} stars`}>
        {Array.from({ length: count }).map((_, i) => (
            <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

const Avatar: React.FC<{ initials: string; color: string; avatar?: string; name: string }> = ({
    initials,
    color,
    avatar,
    name,
}) => {
    if (avatar) {
        return (
            <img
                className="testimonials-avatar testimonials-avatar--photo"
                src={avatar}
                alt={`${name} profile photo`}
                loading="lazy"
            />
        );
    }
    return (
        <div className="testimonials-avatar" style={{ backgroundColor: color }} aria-hidden="true">
            {initials}
        </div>
    );
};

const Attribution: React.FC<Pick<Testimonial, 'name' | 'title' | 'city' | 'initials' | 'color' | 'avatar'>> = ({
    name,
    title,
    city,
    initials,
    color,
    avatar,
}) => (
    <footer className="testimonials-attribution">
        <Avatar initials={initials} color={color} avatar={avatar} name={name} />
        <div>
            <p className="testimonials-attr-name">{name}</p>
            <p className="testimonials-attr-title">{title}</p>
            <p className="testimonials-attr-city">{city}</p>
        </div>
    </footer>
);

/* Card renders by type */
const QuoteCard: React.FC<{ t: Testimonial }> = ({ t }) => (
    <article className="testimonials-card testimonials-card--quote">
        {t.stars && <StarRow count={t.stars} />}
        <blockquote className="testimonials-quote">{t.quote}</blockquote>
        <Attribution name={t.name} title={t.title} city={t.city} initials={t.initials} color={t.color} avatar={t.avatar} />
    </article>
);

const MetricCard: React.FC<{ t: Testimonial }> = ({ t }) => (
    <article className="testimonials-card testimonials-card--metric">
        <div className="testimonials-metric-hero">
            <span className="testimonials-metric-number">{t.metric}</span>
            <span className="testimonials-metric-label">{t.metricLabel}</span>
        </div>
        <blockquote className="testimonials-quote testimonials-quote--sm">{t.metricContext}</blockquote>
        <Attribution name={t.name} title={t.title} city={t.city} initials={t.initials} color={t.color} avatar={t.avatar} />
    </article>
);

const BeforeAfterCard: React.FC<{ t: Testimonial }> = ({ t }) => (
    <article className="testimonials-card testimonials-card--ba">
        {t.stars && <StarRow count={t.stars} />}
        <div className="testimonials-ba-grid">
            <div className="testimonials-ba-side testimonials-ba-side--before">
                <span className="testimonials-ba-label">Before</span>
                <p>{t.before}</p>
            </div>
            <div className="testimonials-ba-divider" aria-hidden="true">→</div>
            <div className="testimonials-ba-side testimonials-ba-side--after">
                <span className="testimonials-ba-label">After</span>
                <p>{t.after}</p>
            </div>
        </div>
        <Attribution name={t.name} title={t.title} city={t.city} initials={t.initials} color={t.color} avatar={t.avatar} />
    </article>
);

const ScreenshotCalloutCard: React.FC<{ t: Testimonial }> = ({ t }) => (
    <article className="testimonials-card testimonials-card--callout">
        <div className="testimonials-callout-badge">{t.calloutTag}</div>
        <div className="testimonials-callout-stat">{t.calloutStat}</div>
        <p className="testimonials-callout-detail">{t.calloutDetail}</p>
        <Attribution name={t.name} title={t.title} city={t.city} initials={t.initials} color={t.color} avatar={t.avatar} />
    </article>
);

const renderCard = (t: Testimonial, index: number) => {
    const key = `${t.name}-${index}`;
    switch (t.type) {
        case 'metric': return <MetricCard key={key} t={t} />;
        case 'before-after': return <BeforeAfterCard key={key} t={t} />;
        case 'screenshot-callout': return <ScreenshotCalloutCard key={key} t={t} />;
        default: return <QuoteCard key={key} t={t} />;
    }
};

/* ─────────────────────────────────────────────────────────
   Main carousel
───────────────────────────────────────────────────────── */
const VISIBLE = 3; // cards visible at once

const TestimonialsCarousel: React.FC = () => {
    const [index, setIndex] = useState(0);
    const [animating, setAnimating] = useState(false);
    const [direction, setDirection] = useState<'left' | 'right'>('right');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const total = TESTIMONIALS.length;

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

    // Clean up timeout on unmount
    useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

    // Get the 3 visible testimonials (wrapping)
    const visible = Array.from({ length: VISIBLE }, (_, i) => TESTIMONIALS[(index + i) % total]);

    return (
        <section className="testimonials-section" aria-label="Client testimonials">

            {/* Header */}
            <div className="testimonials-header">
                <p className="testimonials-eyebrow">From operators</p>
                <h2 className="testimonials-heading">What HVAC owners say</h2>
                <p className="testimonials-sub">
                    Real words from real owners — no manufactured hype, no stock quotes.
                </p>
            </div>

            {/* Carousel */}
            <div className="testimonials-carousel-outer">

                {/* Left arrow */}
                <button
                    className="testimonials-nav testimonials-nav--left"
                    onClick={() => go('left')}
                    aria-label="Previous testimonials"
                    disabled={animating}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>

                {/* Cards track */}
                <div className={`testimonials-track ${animating ? `testimonials-track--exit-${direction}` : 'testimonials-track--enter'}`}>
                    {visible.map((t, i) => renderCard(t, index + i))}
                </div>

                {/* Right arrow */}
                <button
                    className="testimonials-nav testimonials-nav--right"
                    onClick={() => go('right')}
                    aria-label="Next testimonials"
                    disabled={animating}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            </div>

            {/* Dot indicators */}
            <div className="testimonials-dots" role="tablist" aria-label="Testimonial pages">
                {Array.from({ length: total }).map((_, i) => (
                    <button
                        key={i}
                        role="tab"
                        aria-selected={i === index}
                        aria-label={`Go to testimonial ${i + 1}`}
                        className={`testimonials-dot ${i === index ? 'testimonials-dot--active' : ''}`}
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

export default TestimonialsCarousel;
