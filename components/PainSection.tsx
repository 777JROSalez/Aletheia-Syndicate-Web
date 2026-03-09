import React from 'react';
import './PainSection.css';

const PAIN_BULLETS: { icon: string; text: string }[] = [
    {
        icon: '🚛',
        text: 'Idle trucks cost you whether they move or not. A tech sitting at the shop for three hours is $300–$500 in capacity you already paid for — and will never recover.',
    },
    {
        icon: '📋',
        text: 'Gaps on the dispatch board don\'t stay quiet. They become missed install revenue — the kind of job that funds two weeks of payroll — handed to whoever was faster to follow up.',
    },
    {
        icon: '📢',
        text: 'Referrals feel reliable until they aren\'t. One slow month from a property manager or a builder contact goes dark, and you\'re scrambling with no alternative pipeline to fall back on.',
    },
    {
        icon: '💸',
        text: 'Shared lead platforms don\'t generate demand — they sell access to it. You\'re bidding against three competitors in real time, which means you either win the job at a compressed margin or lose it entirely.',
    },
    {
        icon: '⏳',
        text: 'Shoulder season ends fast in Houston. The window between "slow" and "fully booked" is about six weeks — and most of that runway disappears before a new lead channel is even operational.',
    },
];

const PainSection: React.FC = () => {
    return (
        <section id="problem" className="pain-section">
            <div className="pain-container">

                {/* Header */}
                <div className="pain-header">
                    <p className="pain-eyebrow">The Real Cost of the Slow Season</p>
                    <h2 className="pain-heading">
                        In March, your trucks aren't just slow — they're bleeding.
                    </h2>
                    <p className="pain-subheadline">
                        Shoulder season in Houston isn't a brief lull. It's the window where operators with a controlled pipeline separate from operators who are permanently reactive. Here's what the gap actually costs.
                    </p>
                </div>

                {/* Pain bullets */}
                <ul className="pain-bullets" aria-label="Operational pain points">
                    {PAIN_BULLETS.map((bullet, index) => (
                        <li key={index} className="pain-bullet-item">
                            <span className="pain-bullet-icon" aria-hidden="true">{bullet.icon}</span>
                            <span className="pain-bullet-text">{bullet.text}</span>
                        </li>
                    ))}
                </ul>

                {/* Fear of inaction */}
                <div className="pain-inaction">
                    <p className="pain-inaction-text">
                        The mistake isn't running the wrong lead channel. The mistake is waiting until peak season to fix it. By the time you're slammed in June, you don't have bandwidth to build anything new — you're just surviving. Every week you don't have a predictable inbound system running, you're converting technician capacity into overhead instead of revenue. And when the slow season hits again next year, you'll be in the exact same position: relying on the same referral network, the same shared platforms, the same unpredictable pipeline — hoping this cycle is different.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default PainSection;
