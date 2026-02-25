
import React from 'react';

const FOOTER_NAV = ['Work', 'About', 'Contact', 'Blog'];
const FOOTER_SERVICES = ['Web Design', 'Development', 'SaaS Creation', 'SEO'];
const FOOTER_SOCIAL = [
  {
    label: 'Twitter / X', href: '#', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.26 5.632 5.905-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
    )
  },
  {
    label: 'LinkedIn', href: '#', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
    )
  },
  {
    label: 'Dribbble', href: '#', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.84 1.756 11.84c-.036 0-.072 0-.108-.002.001.183.012.642.12 1.123.057.246.15.57.27.92l.347.619zm-1.635-6.73c.459.008 4.495.066 8.706-.96-1.565-2.778-3.254-5.122-3.507-5.467-2.754 1.3-4.8 3.705-5.2 6.426zm11.073-8.66c.262.36 1.976 2.717 3.517 5.56 3.355-1.258 4.78-3.156 4.95-3.386-1.56-1.39-3.59-2.244-5.82-2.244-.9 0-1.768.13-2.647.07z" /></svg>
    )
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-5">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-2 font-serif font-bold tracking-tight text-xl select-none group">
              <img src="/crest-logo.png" alt="Aletheia Syndicate Crest" className="h-6 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
              <div className="flex flex-col leading-none">
                <span className="text-white text-base tracking-wide">ALETHEIA</span>
                <span className="text-gold/80 text-[9px] tracking-[0.2em] font-sans uppercase">Syndicate</span>
              </div>
            </a>
            <p className="text-white/40 text-sm max-w-[240px] leading-relaxed">
              Premium HVAC lead systems and automated pipelines for Houston operators.
            </p>
            <p className="text-xs text-white/25 flex items-center gap-2">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Houston, Texas
            </p>

            {/* Social icons */}
            <div className="flex gap-3 pt-2">
              {FOOTER_SOCIAL.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/8 bg-surface flex items-center justify-center text-white/30 hover:text-crimson hover:border-crimson/30 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-3.5">
              {FOOTER_NAV.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-white/40 hover:text-crimson transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Services</h4>
            <ul className="space-y-3.5">
              {FOOTER_SERVICES.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white/40 hover:text-crimson transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Get Started</h4>
            <div className="space-y-4">
              <p className="text-sm text-white/40 leading-relaxed">
                Have a project in mind? Let's make it happen.
              </p>
              <button className="w-full rounded-full bg-crimson py-2.5 text-sm font-bold text-white hover:bg-crimson-dark transition-colors shadow-crimson-glow border border-crimson/50">
                Start a Project
              </button>
              <a
                href="mailto:hello@aletheiasyndicate.com"
                className="block text-xs text-white/25 hover:text-crimson transition-colors text-center break-all"
              >
                hello@aletheiasyndicate.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/25">
          <p>© {new Date().getFullYear()} Aletheia Syndicate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
