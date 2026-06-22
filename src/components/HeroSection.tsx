import React from 'react';
import { Phone, CheckCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-40" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8" data-reveal>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-2 text-sm text-text-muted">
              <span>{siteContent.hero.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight">
              {siteContent.hero.headline.main}
              <span className="text-primary bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {siteContent.hero.headline.highlight}
              </span>
              <br />
              {siteContent.hero.headline.end}
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#hubungi"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#hubungi');
                }}
                className="bg-primary text-white px-8 py-4 rounded-full uppercase text-sm tracking-wide font-semibold hover:bg-secondary hover:scale-105 transition-all duration-200 shadow-lg shadow-primary/20 text-center"
              >
                {siteContent.hero.ctaPrimary}
              </a>
              <a
                href={`tel:${siteContent.header.phone}`}
                className="flex items-center justify-center gap-2 border-2 border-accent text-accent px-8 py-4 rounded-full uppercase text-sm tracking-wide font-semibold hover:bg-accent hover:text-background transition-all duration-200"
              >
                <Phone size={18} />
                <span>{siteContent.hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-4">
              {siteContent.hero.trustIndicators.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-text-muted">
                  <CheckCircle size={16} className="text-success" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Decorative */}
          <div className="relative hidden md:block" data-reveal>
            <div className="relative">
              {/* Floating Card */}
              <div className="relative z-10 bg-gradient-to-br from-surface to-background border border-border rounded-2xl p-8 shadow-2xl shadow-primary/10 animate-float">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-text-muted text-sm uppercase tracking-wide">Pencapaian 2023</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-primary" />
                      ))}
                    </div>
                  </div>
                  <div className="text-6xl font-display font-bold text-white">
                    95<span className="text-primary">%</span>
                  </div>
                  <div className="text-lg text-text-muted">Pelajar Skor A/A+</div>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div>
                      <div className="text-2xl font-bold text-white">200+</div>
                      <div className="text-xs text-text-muted">Pelajar</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">8</div>
                      <div className="text-xs text-text-muted">Tahun</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">100%</div>
                      <div className="text-xs text-text-muted">Lulus</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Geometric Shapes */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
              
              {/* Abstract Lines */}
              <div className="absolute top-1/2 -right-12 w-24 h-1 bg-gradient-to-r from-primary to-transparent" />
              <div className="absolute bottom-1/3 -left-12 w-32 h-1 bg-gradient-to-l from-accent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};
