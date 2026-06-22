import React from 'react';
import { Book, Calculator, Globe, FlaskConical, Landmark, BarChart, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Book,
  Calculator,
  Globe,
  FlaskConical,
  Landmark,
  BarChart,
};

export const SubjectsSection: React.FC = () => {
  return (
    <section id="subjek" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            {siteContent.subjects.overline}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            {siteContent.subjects.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.subjects.subheading}
          </p>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {siteContent.subjects.cards.map((subject, index) => {
            const Icon = iconMap[subject.icon];
            return (
              <div
                key={index}
                className="bg-background border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:-translate-y-1 group"
                data-reveal
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-primary" size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {subject.title}
                    </h3>
                    <p className="text-sm text-accent mb-3 font-medium">
                      {subject.levels}
                    </p>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {subject.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Schedule Section */}
        <div className="bg-background border border-border rounded-2xl p-8 md:p-10" data-reveal>
          <div className="mb-8">
            <h3 className="font-display text-3xl font-bold text-white mb-3">
              {siteContent.subjects.schedule.title}
            </h3>
            <p className="text-text-muted">
              {siteContent.subjects.schedule.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {siteContent.subjects.schedule.days.map((day, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-xl p-6 hover:border-primary/50 transition-colors duration-200"
              >
                <div className="font-semibold text-white mb-4 pb-3 border-b border-border">
                  {day.day}
                </div>
                <ul className="space-y-2">
                  {day.classes.map((classItem, classIndex) => (
                    <li
                      key={classIndex}
                      className="text-sm text-text-muted flex items-start gap-2"
                    >
                      <span className="text-primary mt-1">•</span>
                      <span>{classItem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
