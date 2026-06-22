import React from 'react';
import { Award, Users, Calendar, CheckCircle, Quote, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Award,
  Users,
  Calendar,
  CheckCircle,
};

export const AchievementsSection: React.FC = () => {
  return (
    <section id="pencapaian" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            {siteContent.achievements.overline}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            {siteContent.achievements.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.achievements.subheading}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {siteContent.achievements.stats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <div
                key={index}
                className="bg-surface border border-border rounded-2xl p-8 text-center hover:border-primary transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 group"
                data-reveal
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-primary" size={28} />
                </div>
                <div className="font-display text-5xl font-bold text-white mb-3">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonial Highlight */}
        <div
          className="bg-gradient-to-br from-surface to-background border border-border rounded-2xl p-8 md:p-12 relative"
          data-reveal
        >
          <Quote className="absolute top-8 left-8 text-primary/20" size={48} />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8 italic">
              "{siteContent.achievements.testimonialHighlight.quote}"
            </p>
            <div className="flex flex-col items-center gap-2">
              <div className="font-semibold text-white">
                {siteContent.achievements.testimonialHighlight.author}
              </div>
              <div className="text-sm text-text-muted">
                {siteContent.achievements.testimonialHighlight.role}
              </div>
              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-5 h-5 rounded-sm bg-primary" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Chart Element */}
        <div className="mt-16 grid md:grid-cols-3 gap-4" data-reveal>
          <div className="bg-surface border border-border rounded-xl p-6 flex items-end gap-3 h-32">
            <div className="flex-1 bg-gradient-to-t from-primary to-primary/50 rounded-t" style={{ height: '90%' }}>
              <div className="text-xs text-white font-semibold text-center pt-2">2021</div>
            </div>
            <div className="flex-1 bg-gradient-to-t from-primary to-primary/50 rounded-t" style={{ height: '95%' }}>
              <div className="text-xs text-white font-semibold text-center pt-2">2022</div>
            </div>
            <div className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t" style={{ height: '100%' }}>
              <div className="text-xs text-white font-semibold text-center pt-2">2023</div>
            </div>
          </div>
          <div className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-center md:col-span-2">
            <div className="text-2xl font-display font-bold text-white mb-2">
              Peningkatan Konsisten
            </div>
            <p className="text-sm text-text-muted">
              Pencapaian pelajar kami meningkat setiap tahun dengan kaedah pengajaran yang terbukti berkesan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
