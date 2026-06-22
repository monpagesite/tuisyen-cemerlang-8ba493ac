import React from 'react';
import { GraduationCap, Users, TrendingUp, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Users,
  TrendingUp,
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="keistimewaan" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            {siteContent.features.overline}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white max-w-3xl mx-auto">
            {siteContent.features.heading}
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {siteContent.features.cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={index}
                className="bg-surface border border-border rounded-2xl p-10 hover:border-primary transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 group"
                data-reveal
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white" size={24} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-white mb-4">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
