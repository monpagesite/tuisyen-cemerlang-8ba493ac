import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    studentName: '',
    level: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Terima kasih! Kami akan menghubungi anda tidak lama lagi.');
    setFormData({
      name: '',
      phone: '',
      studentName: '',
      level: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="hubungi" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-30" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            {siteContent.contact.overline}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            {siteContent.contact.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.contact.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8" data-reveal>
            {/* Quick Contact Cards */}
            <div className="bg-surface border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <Phone className="text-white" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-muted mb-1">Hubungi Kami</div>
                  <a
                    href={`tel:${siteContent.contact.phone}`}
                    className="text-xl font-semibold text-white hover:text-primary transition-colors"
                  >
                    {siteContent.contact.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-8 hover:border-accent transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="text-white" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-muted mb-1">WhatsApp</div>
                  <a
                    href={`https://wa.me/${siteContent.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-semibold text-white hover:text-accent transition-colors"
                  >
                    Chat dengan Kami
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-primary" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-muted mb-1">Email</div>
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="text-lg font-semibold text-white hover:text-primary transition-colors"
                  >
                    {siteContent.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-muted mb-1">Lokasi</div>
                  <p className="text-white leading-relaxed">
                    {siteContent.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary" size={20} />
                </div>
                <div>
                  <div className="text-sm text-text-muted mb-2">Waktu Operasi</div>
                  <div className="space-y-1 text-sm text-white">
                    <p>{siteContent.contact.hours.weekdays}</p>
                    <p>{siteContent.contact.hours.weekend}</p>
                    <p className="text-text-muted">{siteContent.contact.hours.closed}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="bg-surface border border-border rounded-2xl p-8 md:p-10" data-reveal>
            <h3 className="font-display text-2xl font-bold text-white mb-6">
              Borang Pendaftaran
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-2">
                  {siteContent.contact.formFields.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text-muted mb-2">
                  {siteContent.contact.formFields.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="studentName" className="block text-sm font-medium text-text-muted mb-2">
                  {siteContent.contact.formFields.studentName}
                </label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="level" className="block text-sm font-medium text-text-muted mb-2">
                    {siteContent.contact.formFields.level}
                  </label>
                  <select
                    id="level"
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  >
                    <option value="">Pilih</option>
                    {siteContent.contact.levels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-text-muted mb-2">
                    {siteContent.contact.formFields.subject}
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  >
                    <option value="">Pilih</option>
                    {siteContent.contact.subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-2">
                  {siteContent.contact.formFields.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white px-8 py-4 rounded-full uppercase text-sm tracking-wide font-semibold hover:bg-secondary hover:scale-105 transition-all duration-200 shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                <Send size={18} />
                {siteContent.contact.formFields.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
