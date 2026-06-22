import React from 'react';
import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimoni" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            {siteContent.testimonials.overline}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            {siteContent.testimonials.heading}
          </h2>
        </div>

        {/* Testimonials Grid - Staggered Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-background border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${
                index % 2 === 1 ? 'md:mt-8' : ''
              }`}
              data-reveal
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-primary fill-primary" size={18} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-text-muted leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="pt-6 border-t border-border">
                <div className="font-semibold text-white mb-1">
                  {testimonial.author}
                </div>
                <div className="text-sm text-text-muted">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
