
import React from 'react';
import Header from './Header';
import Footer from './Footer';

const SERVICES = [
    {
        title: 'Web Design & Development',
        description:
            'Conversion-focused websites built to represent your brand at its highest level — not templates with swapped logos, but purpose-built digital experiences.',
    },
    {
        title: 'SaaS Products & Tools',
        description:
            'From idea to launch. I build the internal and customer-facing tools that give businesses a real operational edge in their market.',
    },
    {
        title: 'Web Applications',
        description:
            'Custom dashboards, client portals, booking systems, and complex business logic — the stuff no template builder can touch.',
    },
    {
        title: 'Digital Strategy & SEO',
        description:
            'Four years of marketing and sales experience means I build with the full funnel in mind. Traffic that converts, not just traffic that shows up.',
    },
];

const DIFFERENTIATORS = [
    {
        title: 'Sales Experience = Better Conversion',
        body: [
            'Most developers hand you a beautiful site and move on. I spent four years in sales — first retail, then B2B — studying what makes people act. That experience is baked into every layout, every headline, every call to action I ship.',
            "A site that looks good is table stakes. A site that makes your phone ring is the goal. I know the difference, and I build for the outcome.",
        ],
    },
    {
        title: 'Houston-Forged Hustle',
        body: [
            "Houston doesn't produce people who wait around for permission. Big city, big ambition, zero tolerance for mediocrity. Those values come through in the work — tight timelines, clean delivery, and a standard that doesn't slip just because the deadline is tight.",
            'When I commit to a project, it gets done. On time. At the level we agreed on.',
        ],
    },
    {
        title: 'I Build What I Sell',
        body: [
            "I don't just build for clients — I've launched my own web properties and products. That means I'm not theorizing about what works. I'm testing it on my own money, my own time, my own brand first.",
            'The perspective that comes from being a builder and an operator is rare. It shows in every project I touch.',
        ],
    },
];

const TECH_STACK = {
    Frontend: ['React', 'Next.js', 'TypeScript', 'Vite', 'Framer Motion'],
    Backend: ['Node.js', 'Supabase', 'PostgreSQL', 'REST APIs'],
    Infrastructure: ['Vercel', 'AWS', 'Stripe', 'Sanity CMS'],
    'AI & Automation': ['LLM Integration', 'Agentic Workflows', 'AI-Assisted Dev'],
};

const AboutPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-background text-text-primary">
            <Header />

            <main className="pt-32">

                {/* ── HERO ────────────────────────────────────────────── */}
                <section className="py-20 md:py-28">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-2 gap-16 items-center">

                            {/* Left: Text */}
                            <div>
                                <p className="text-crimson text-sm font-bold uppercase tracking-widest mb-4">About</p>
                                <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.05] mb-5">
                                    The Builder<br />Behind the Work
                                </h1>
                                <div className="w-12 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-7" />
                                <p className="text-white/55 text-lg leading-relaxed">
                                    I build websites, web applications, and SaaS platforms for businesses that need
                                    enterprise-quality results without enterprise budgets or timelines. Based in
                                    Houston, Texas — working with clients everywhere.
                                </p>
                            </div>

                            {/* Right: Photo */}
                            <div className="relative group">
                                <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-surface border border-white/8 relative z-10 shadow-2xl">
                                    <img
                                        src="/portrait.png"
                                        alt="Aletheia Syndicate Builder"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    {/* Subtle gradient overlay to match dark aesthetic */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80 pointer-events-none" />
                                </div>
                                {/* Glow accent */}
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-crimson/20 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-60" />
                            </div>

                        </div>
                    </div>
                </section>

                {/* ── HOW I GOT HERE ──────────────────────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            How I Got Here
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-10" />

                        <div className="space-y-6 text-white/60 text-[1.05rem] leading-[1.85]">
                            <p>
                                It started on a retail floor. Not behind a laptop — behind a counter, face to face
                                with real people, learning in real time what convinces someone to act and what makes
                                them walk away. That environment sharpened something in me: a relentless focus on the
                                customer. What do they actually need? What fear is holding them back? What does the
                                right answer look like for <em>them</em>, not just on paper?
                            </p>
                            <p>
                                From retail I transitioned into B2B sales. Bigger deals, longer cycles, more
                                stakeholders. I learned to think in systems and ROI — to speak the language of
                                decision-makers who are responsible for real budgets and real outcomes. Four years of
                                that environment doesn't just teach you how to sell. It teaches you how businesses
                                actually work: where the gaps are, where the friction is, and what owners lose sleep
                                over.
                            </p>
                            <p>
                                That's when I started to see the gap.
                            </p>
                            <p>
                                Company after company I worked with had the same problem: their digital presence was
                                embarrassing compared to the quality of what they actually offered. Clunky websites
                                built on outdated templates. No tooling. No automation. Operations still running on
                                spreadsheets and group chats. The businesses that needed a serious digital upgrade the
                                most were the ones least equipped to navigate the agency world — where costs start
                                high and expectations stay low.
                            </p>
                            <p>
                                In 2023, I started building. First a site here, a landing page there. Small projects,
                                real clients, real feedback. I brought everything I'd learned in four years of
                                sales and marketing — the consumer psychology, the copywriting instincts, the
                                obsession with conversion — and I applied it to every pixel and every line of code.
                            </p>
                            <p>
                                The results spoke for themselves. Clients started referring other clients. Projects got
                                bigger. The niche got clearer. And what started as a side skill became the thing I
                                build my future on.
                            </p>
                            <p className="text-crimson font-semibold">
                                I started Aletheia Syndicate to close that gap — and to make sure the best businesses
                                in any room have a digital presence that actually matches their quality.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── WHAT I ACTUALLY DO ──────────────────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            What I Actually Do
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-8" />

                        <div className="space-y-5 text-white/60 text-[1.05rem] leading-[1.85] mb-12">
                            <p>
                                I help businesses build the digital infrastructure they actually need. Sometimes
                                that's a marketing website that turns visitors into inbound leads. Sometimes it's a
                                web application with user accounts, dashboards, and complex business logic. Sometimes
                                it's a full SaaS product — taken from an idea on a napkin all the way to a live,
                                revenue-generating tool.
                            </p>
                            <p>
                                The common thread is building things that <em>work</em> — not just things that look
                                good in a portfolio screenshot, but things that perform for the businesses staking
                                their name on them.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {SERVICES.map((s) => (
                                <div
                                    key={s.title}
                                    className="p-6 rounded-2xl border border-white/8 bg-surface hover:border-crimson/30 hover:bg-surface-elevated transition-all duration-200"
                                >
                                    <h3 className="text-white font-semibold text-base mb-2">{s.title}</h3>
                                    <p className="text-white/45 text-sm leading-relaxed">{s.description}</p>
                                </div>
                            ))}
                        </div>

                        <p className="mt-10 text-white/55 text-[1.05rem] leading-[1.85]">
                            I've built for real estate investors, automotive shops, wellness brands, luxury goods
                            retailers, and service businesses across multiple industries. Not because I specialize
                            in those niches, but because the fundamentals — clear positioning, strong conversion
                            design, and solid engineering — transfer everywhere.
                        </p>
                        <p className="mt-4 text-crimson font-semibold">
                            Your industry might be new to me. It won't be by the time we launch.
                        </p>
                    </div>
                </section>

                {/* ── WHY I WORK DIFFERENTLY ──────────────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            Why I Work Differently
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-12" />

                        <div className="space-y-12">
                            {DIFFERENTIATORS.map((d) => (
                                <div key={d.title}>
                                    <h3 className="text-white font-bold text-xl mb-4">{d.title}</h3>
                                    <div className="space-y-4">
                                        {d.body.map((para, i) => (
                                            <p key={i} className="text-white/60 text-[1.05rem] leading-[1.85]">{para}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <div>
                                <h3 className="text-white font-bold text-xl mb-4">Faster Delivery Through Better Tools</h3>
                                <p className="text-white/60 text-[1.05rem] leading-[1.85] mb-4">
                                    I use state-of-the-art AI and agentic development tools throughout my workflow —
                                    not to replace craftsmanship, but to eliminate the tedious parts of development so
                                    more time goes into the work that actually requires human judgment.
                                </p>
                                <p className="text-white/60 text-[1.05rem] leading-[1.85] mb-4">
                                    Tasks that used to take days take hours. Research that used to mean a hundred
                                    browser tabs happens in focused, structured sessions. The result is faster delivery
                                    without sacrificing quality.
                                </p>
                                <p className="text-white font-semibold">
                                    When I quote a timeline, I hit it. When I say something will be done, it gets done.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── TECH STACK ──────────────────────────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            The Technical Side
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-12" />

                        <div className="grid sm:grid-cols-2 gap-10 mb-10">
                            {Object.entries(TECH_STACK).map(([category, tools]) => (
                                <div key={category}>
                                    <p className="text-crimson text-xs font-bold uppercase tracking-widest mb-4">
                                        {category}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {tools.map((tool) => (
                                            <span
                                                key={tool}
                                                className="px-3 py-1.5 rounded-lg border border-white/10 bg-surface text-white/60 text-sm font-medium"
                                            >
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="text-white/50 text-[1.05rem] leading-[1.85]">
                            I pick tools based on what the project needs, not what's trending. Everything on this
                            list has been battle-tested across real client projects — not just read about in a
                            tutorial.
                        </p>
                    </div>
                </section>

                {/* ── BEYOND THE WORK ─────────────────────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            Beyond the Work
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-10" />

                        <div className="space-y-5 text-white/60 text-[1.05rem] leading-[1.85]">
                            <p>
                                I'm from Houston, Texas — a city that doesn't produce people who sit still. When I'm
                                not building, I'm studying the next thing worth building: new AI capabilities, new
                                market opportunities, new ways to create leverage for the businesses I work with.
                            </p>
                            <p>
                                I run my own projects alongside client work. That means I'm not just a vendor — I'm
                                an operator who understands what it actually feels like to depend on the software you
                                build. It keeps me sharp. It keeps me honest. And it means the advice I give comes
                                from real experience, not theory.
                            </p>
                            <p>
                                I got into this because I saw a real problem and believed I could solve it better than
                                what the market was offering. That conviction hasn't changed. Every project that ships
                                is proof of that.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── WHAT WORKING TOGETHER LOOKS LIKE ────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            What Working Together Looks Like
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-10" />

                        <div className="space-y-5 text-white/60 text-[1.05rem] leading-[1.85]">
                            <p>
                                I take on a limited number of projects at a time because I would rather do a few
                                things exceptionally well than many things adequately. If we work together, you get
                                my actual attention — not a handoff to a junior or an offshore team once the contract
                                is signed.
                            </p>
                            <p>
                                Communication is direct. I will tell you what I think, flag problems early, and
                                explain decisions in terms that make sense whether you are technical or not. No jargon
                                for the sake of sounding smart. No updates that say nothing.
                            </p>
                            <p className="text-white font-semibold">
                                Timelines are realistic and honored. Budgets are respected. Deliverables are what we
                                agreed they would be.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── QUICK FACTS ─────────────────────────────────────── */}
                <section className="py-20 border-t border-white/6">
                    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            Quick Facts
                        </h2>
                        <div className="w-10 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-10" />

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {[
                                { label: 'Location', value: 'Houston, Texas' },
                                { label: 'Building Since', value: '2023' },
                                { label: 'Background', value: 'Retail & B2B Sales' },
                                { label: 'Sales Experience', value: '4 Years' },
                                { label: 'Specialty', value: 'Conversion-Driven Design' },
                                { label: 'Approach', value: 'Sales-led, industry-agnostic' },
                            ].map((fact) => (
                                <div
                                    key={fact.label}
                                    className="p-5 rounded-2xl border border-white/8 bg-surface"
                                >
                                    <p className="text-white/35 text-xs font-medium uppercase tracking-widest mb-1.5">
                                        {fact.label}
                                    </p>
                                    <p className="text-white font-semibold text-sm leading-snug">
                                        {fact.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CLOSING CTA ─────────────────────────────────────── */}
                <section className="py-24 border-t border-white/6">
                    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.1] mb-4">
                            If that sounds like what you're looking for
                        </h2>
                        <p className="text-white/45 text-lg mb-10">Let's talk about your project.</p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                            <button className="rounded-full bg-crimson px-8 py-3.5 text-sm font-bold text-white hover:bg-ember transition-all duration-300 shadow-crimson-glow hover:shadow-ember-glow hover:scale-[1.03] active:scale-[0.98]">
                                Book a Discovery Call
                            </button>
                            <a
                                href="/work"
                                className="text-sm font-semibold text-white/60 hover:text-white transition-colors"
                            >
                                View My Work
                            </a>
                        </div>

                        <p className="text-white/35 text-sm flex items-center justify-center gap-2">
                            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            or email me at{' '}
                            <a
                                href="mailto:hello@aletheiasyndicate.com"
                                className="text-crimson hover:text-ember transition-colors"
                            >
                                hello@aletheiasyndicate.com
                            </a>
                        </p>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default AboutPage;
