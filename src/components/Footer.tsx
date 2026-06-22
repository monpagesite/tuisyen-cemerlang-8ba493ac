import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap = {
  Facebook,
  Instagram,
  MessageCircle,
};

export const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="text-text-muted leading-relaxed mb-6 max-w-md">
              {siteContent.footer.tagline}
            </p>
            <div className="flex gap-4">
              {siteContent.footer.social.map((social) => {
                const Icon = socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all duration-200"
                    aria-label={social.platform}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-sm tracking-wider">
              Pautan Pantas
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-text-muted hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-sm tracking-wider">
              Hubungi Kami
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href={`tel:${siteContent.footer.phone}`}
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  {siteContent.footer.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href={`mailto:${siteContent.footer.email}`}
                  className="text-text-muted hover:text-primary transition-colors break-all"
                >
                  {siteContent.footer.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-text-muted">{siteContent.footer.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hours */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-4 text-center md:text-left">
            {siteContent.footer.hours.map((hour, index) => (
              <div key={index} className="text-sm text-text-muted">
                {hour}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p>{siteContent.footer.copyright}</p>
          <p>
            Built with{' '}
            <span className="text-primary">❤</span> for Malaysian students
          </p>
        </div>
      </div>
    </footer>
  );
};
