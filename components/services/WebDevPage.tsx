import React, { useEffect } from 'react';
import Header from '../Header';
import Footer from '../Footer';
import WebDevHero from './WebDevHero';
import DevBusinessImpact from './DevBusinessImpact';
import DevFeatures from './DevFeatures';
import PageBuilderSection from './PageBuilderSection';
import DevWhoItsFor from './DevWhoItsFor';
import DevFaq from './DevFaq';
import ServiceCta from './ServiceCta';

const useScrollAnimation = () => {
    useEffect(() => {
        // Scroll to top on mount
        window.scrollTo(0, 0);

        const attachObserver = () => {
            const elements = document.querySelectorAll('.fade-up');
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
            );
            elements.forEach((el) => observer.observe(el));
            return () => observer.disconnect();
        };

        // Small delay to let DOM settle after mount
        const timer = setTimeout(attachObserver, 100);
        return () => clearTimeout(timer);
    }, []);
};

const WebDevPage: React.FC = () => {
    useScrollAnimation();

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <Header />
            <main>
                <WebDevHero />
                <DevBusinessImpact />
                <DevFeatures />
                <PageBuilderSection />
                <DevWhoItsFor />
                <DevFaq />
                <ServiceCta />
            </main>
            <Footer />
        </div>
    );
};

export default WebDevPage;
