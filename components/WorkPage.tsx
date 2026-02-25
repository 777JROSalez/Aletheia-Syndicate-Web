
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

type Category = 'All' | 'Web Design' | 'Development' | 'SaaS' | 'E-Commerce';

interface WorkProject {
    id: string;
    title: string;
    industry: string;
    serviceType: string;
    category: Category;
    image: string;
    link?: string;
    featured?: boolean;
}

const PROJECTS: WorkProject[] = [
    {
        id: 'flipops',
        title: 'FlipOps',
        industry: 'Real Estate',
        serviceType: 'SaaS Platform',
        category: 'SaaS',
        image: 'https://picsum.photos/seed/flipops/900/620',
        featured: true,
    },
    {
        id: 'bluegrass',
        title: 'Bluegrass Precision Motorwerks',
        industry: 'Automotive',
        serviceType: 'Web Design',
        category: 'Web Design',
        image: 'https://picsum.photos/seed/bluegrass/900/620',
    },
    {
        id: 'sold-by-you',
        title: 'Sold By You',
        industry: 'Real Estate',
        serviceType: 'Web Development',
        category: 'Development',
        image: 'https://picsum.photos/seed/soldby/900/620',
    },
    {
        id: 'pink-post',
        title: 'Pink Post Installations',
        industry: 'Real Estate Services',
        serviceType: 'SaaS Platform',
        category: 'SaaS',
        image: 'https://picsum.photos/seed/pinkpost/900/620',
    },
    {
        id: 'recovery-plus',
        title: 'Recovery Plus',
        industry: 'Health & Wellness',
        serviceType: 'Web Design',
        category: 'Web Design',
        image: 'https://picsum.photos/seed/recovplus/900/620',
    },
    {
        id: 'lim-carlson',
        title: 'Lim & Carlson',
        industry: 'Luxury Retail',
        serviceType: 'E-Commerce',
        category: 'E-Commerce',
        image: 'https://picsum.photos/seed/limcarlson/900/620',
        link: '/work/lim-carlson',
        featured: true,
    },
    {
        id: 'kentucky-cigars',
        title: 'Kentucky Gentlemen Cigars',
        industry: 'Luxury Retail',
        serviceType: 'E-Commerce',
        category: 'E-Commerce',
        image: 'https://picsum.photos/seed/kycigars/900/620',
    },
    {
        id: 'turleen',
        title: 'Turleen',
        industry: 'SaaS',
        serviceType: 'SaaS Platform',
        category: 'SaaS',
        image: 'https://picsum.photos/seed/turleen/900/620',
    },
];

const CATEGORIES: Category[] = ['All', 'Web Design', 'Development', 'SaaS', 'E-Commerce'];

const CATEGORY_TAG_COLORS: Record<string, string> = {
    'Web Design': 'bg-blue-500/15 text-blue-400 border-blue-400/30',
    'Web Development': 'bg-purple-500/15 text-purple-400 border-purple-400/30',
    'SaaS Platform': 'bg-crimson/15 text-crimson border-crimson/30',
    'E-Commerce': 'bg-amber-500/15 text-amber-400 border-amber-400/30',
};

const WorkPage: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('All');

    const filtered =
        activeCategory === 'All'
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeCategory);

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <Header />

            <main className="pt-36 pb-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Page Header */}
                    <div className="mb-12">
                        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
                            Selected Work
                        </h1>
                        <div className="w-12 h-1 bg-gradient-to-r from-crimson to-ember rounded-full mb-6" />
                        <p className="text-white/50 text-lg max-w-2xl">
                            A collection of projects showcasing our approach to web design, development, and SaaS creation for startups and established brands.
                        </p>
                    </div>

                    {/* Category Filter Tabs */}
                    <div className="flex flex-wrap gap-2 mb-12">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${activeCategory === cat
                                        ? 'bg-crimson border-crimson text-white shadow-crimson-glow'
                                        : 'border-white/15 bg-white/5 text-white/60 hover:text-white hover:border-white/30 hover:bg-white/10'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Project Grid */}
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                        {filtered.map((project) => (
                            <article
                                key={project.id}
                                className="group relative break-inside-avoid rounded-2xl overflow-hidden border border-white/8 bg-surface cursor-pointer"
                            >
                                {/* Image */}
                                <div className="overflow-hidden aspect-[4/3]">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        draggable={false}
                                    />
                                </div>

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Hover CTA */}
                                {project.link && (
                                    <Link
                                        to={project.link}
                                        className="absolute inset-0 flex items-end justify-start p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                                        aria-label={`View ${project.title}`}
                                    >
                                        <span className="inline-flex items-center gap-2 text-white font-semibold text-sm">
                                            View Project
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </span>
                                    </Link>
                                )}

                                {/* Card Footer */}
                                <div className="p-5">
                                    {/* Category badge */}
                                    <span
                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border mb-3 ${CATEGORY_TAG_COLORS[project.serviceType] ?? 'bg-white/10 text-white/60 border-white/10'
                                            }`}
                                    >
                                        {project.serviceType}
                                    </span>

                                    <h3 className="text-white font-bold text-lg leading-snug mb-1">
                                        {project.title}
                                    </h3>
                                    <p className="text-white/40 text-sm">{project.industry}</p>

                                    {project.link && (
                                        <Link
                                            to={project.link}
                                            className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold text-crimson hover:text-ember transition-colors"
                                        >
                                            View Project
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </Link>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Empty state */}
                    {filtered.length === 0 && (
                        <div className="py-24 text-center">
                            <p className="text-white/30 text-lg">No projects in this category yet.</p>
                        </div>
                    )}

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default WorkPage;
