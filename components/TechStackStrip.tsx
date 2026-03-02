import React from 'react';

const TOOLS = [
    { name: 'Instantly', label: 'Cold Email' },
    { name: 'GoHighLevel', label: 'CRM' },
    { name: 'Make', label: 'Automation' },
    { name: 'Zapier', label: 'Integration' },
    { name: 'Calendly', label: 'Scheduling' },
    { name: 'Twilio', label: 'SMS' },
    { name: 'Google Ads', label: 'Paid Traffic' },
    { name: 'Slack', label: 'Reporting' },
];

// Duplicate for seamless loop
const ITEMS = [...TOOLS, ...TOOLS];

const TechStackStrip: React.FC = () => {
    return (
        <section className="relative py-8 bg-surface border-y border-white/5 overflow-hidden">
            {/* Left/right fade masks */}
            <div
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10"
                style={{ background: 'linear-gradient(to right, var(--surface, #0d0a18), transparent)' }}
            />
            <div
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10"
                style={{ background: 'linear-gradient(to left, var(--surface, #0d0a18), transparent)' }}
            />

            <div className="flex items-center gap-3 mb-3 justify-center">
                <p className="text-white/30 text-xs font-bold uppercase tracking-[0.2em] text-center">
                    Powered by the industry&apos;s best tools
                </p>
            </div>

            {/* Marquee track */}
            <div className="relative w-full overflow-hidden">
                <div
                    className="flex gap-4 w-max"
                    style={{
                        animation: 'marquee 28s linear infinite',
                    }}
                >
                    {ITEMS.map((tool, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-2 bg-surface-elevated/40 backdrop-blur border border-white/10 rounded-full px-5 py-2 flex-shrink-0 group hover:border-gold/30 transition-colors"
                        >
                            <span className="text-white font-semibold text-sm tracking-tight whitespace-nowrap">
                                {tool.name}
                            </span>
                            <span className="text-white/30 text-xs font-medium whitespace-nowrap">
                                · {tool.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Keyframe animation — injected as a style tag for a self-contained component */}
            <style>{`
                @keyframes marquee {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </section>
    );
};

export default TechStackStrip;
