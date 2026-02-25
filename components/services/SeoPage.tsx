import React, { useEffect } from 'react';
import Header from '../Header';
import Footer from '../Footer';
import SeoHero from './SeoHero';
import SeoBusinessImpact from './SeoBusinessImpact';
import SeoFeatures from './SeoFeatures';
import SeoDiySection from './SeoDiySection';
import SeoWhoItsFor from './SeoWhoItsFor';
import SeoFaq from './SeoFaq';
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

const SeoPage: React.FC = () => {
    useScrollAnimation();

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <Header />
            <main>
                <SeoHero />
                <SeoBusinessImpact />
                <SeoFeatures />
                <SeoDiySection />
                <SeoWhoItsFor />
                <SeoFaq />
                <ServiceCta />
            </main>
            <Footer />
        </div>
    );
};

export default SeoPage;
