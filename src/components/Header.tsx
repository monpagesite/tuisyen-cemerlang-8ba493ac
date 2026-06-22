import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              className="font-display text-2xl text-white font-bold hover:text-primary transition-colors"
            >
              {siteContent.header.logo}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {siteContent.header.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-sm uppercase tracking-wide text-text-muted hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${siteContent.header.phone}`}
                className="flex items-center gap-2 text-accent font-semibold hover:text-accent-bright transition-colors"
              >
                <Phone size={18} />
                <span>{siteContent.header.phone}</span>
              </a>
              <a
                href="#hubungi"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#hubungi');
                }}
                className="bg-primary text-white px-6 py-3 rounded-full uppercase text-sm tracking-wide font-semibold hover:bg-secondary hover:scale-105 transition-all duration-200"
              >
                {siteContent.header.cta}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2 hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-background">
            <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
              {siteContent.header.nav.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-4xl font-display font-bold text-white hover:text-primary transition-colors"
                  style={{
                    animation: `fadeInUp 0.4s ease-out ${index * 0.05}s both`,
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`tel:${siteContent.header.phone}`}
                className="flex items-center gap-3 text-2xl text-accent font-semibold mt-8"
                style={{
                  animation: `fadeInUp 0.4s ease-out ${
                    siteContent.header.nav.length * 0.05 + 0.1
                  }s both`,
                }}
              >
                <Phone size={24} />
                <span>{siteContent.header.phone}</span>
              </a>
              <a
                href="#hubungi"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#hubungi');
                }}
                className="bg-primary text-white px-8 py-4 rounded-full uppercase text-sm tracking-wide font-semibold hover:bg-secondary transition-all mt-4"
                style={{
                  animation: `fadeInUp 0.4s ease-out ${
                    siteContent.header.nav.length * 0.05 + 0.2
                  }s both`,
                }}
              >
                {siteContent.header.cta}
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};
