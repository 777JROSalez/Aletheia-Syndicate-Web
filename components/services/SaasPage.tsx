import React, { useEffect } from 'react';
import Header from '../Header';
import Footer from '../Footer';
import SaasHero from './SaasHero';
import SaasBusinessImpact from './SaasBusinessImpact';
import SaasFeatures from './SaasFeatures';
import SaasNoCodeSection from './SaasNoCodeSection';
import SaasWhoItsFor from './SaasWhoItsFor';
import SaasFaq from './SaasFaq';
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

const SaasPage: React.FC = () => {
    useScrollAnimation();

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <Header />
            <main>
                <SaasHero />
                <SaasBusinessImpact />
                <SaasFeatures />
                <SaasNoCodeSection />
                <SaasWhoItsFor />
                <SaasFaq />
                <ServiceCta />
            </main>
            <Footer />
        </div>
    );
};

export default SaasPage;
