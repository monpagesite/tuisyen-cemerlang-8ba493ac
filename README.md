# Tuisyen Cemerlang

A modern, premium tutoring center marketing website built with Vite, React 18, TypeScript, and Tailwind CSS.

## 🎨 Design System

**Dark Luxury meets Educational Energy** — A near-black background with energetic coral-orange accents, creating a premium yet approachable feel for a tutoring center.

### Color Palette
- **Primary**: `#FF6B35` (energetic coral-orange)
- **Secondary**: `#F7931E` (warm amber)
- **Accent**: `#00D9FF` (electric cyan)
- **Background**: `#0A0A0A` (near-black)
- **Surface**: `#141414` (dark charcoal)
- **Border**: `#2A2A2A` (subtle borders)
- **Text**: `#F5F5F5` (near-white)
- **Text Muted**: `#9CA3AF` (muted gray)
- **Success**: `#10B981` (green)

### Typography
- **Headings**: Clash Display (Fontshare) - Bold, confident display font
- **Body**: Satoshi (Fontshare) - Clean, modern sans-serif
- **Scale**: Responsive from mobile to desktop with fluid type sizing

## 🚀 Features

- ⚡ Lightning-fast Vite build system
- 🎨 Dark luxury design with premium feel
- 📱 Fully responsive mobile-first design
- ♿ Accessible with semantic HTML and ARIA labels
- 🎭 Smooth scroll animations and micro-interactions
- 📝 Contact form with validation
- 🎯 Sticky navigation with scroll effects
- 💫 Intersection Observer scroll reveals

## 📦 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Sticky navigation
│   ├── HeroSection.tsx # Hero with CTAs
│   ├── FeaturesSection.tsx
│   ├── SubjectsSection.tsx
│   ├── AchievementsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── lib/
│   └── siteContent.ts  # All site copy and data
├── App.tsx             # Main app composition
├── main.tsx            # Entry point
└── index.css           # Global styles + design tokens
```

## 🛠️ Development

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🎯 Key Sections

1. **Header** - Sticky navbar with smooth scroll navigation
2. **Hero** - Asymmetric layout with bold headline and dual CTAs
3. **Keistimewaan** (Features) - 3-card grid showcasing advantages
4. **Subjek & Jadual** (Subjects & Schedule) - Subject cards + weekly schedule
5. **Pencapaian** (Achievements) - Stats showcase with testimonial highlight
6. **Testimoni** (Testimonials) - Staggered grid of parent reviews
7. **Hubungi** (Contact) - Registration form + contact information
8. **Footer** - Complete contact details and quick links

## 🎨 Design Principles

- **60-30-10 Rule**: 60% dark backgrounds, 30% content/text, 10% accent colors
- **Generous Spacing**: Comfortable breathing room between sections
- **Consistent Hierarchy**: Clear visual hierarchy with display fonts
- **Purposeful Animation**: Subtle scroll reveals and hover states
- **Accessibility First**: Semantic HTML, proper contrast, keyboard navigation

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts` for easy updates. No hardcoded strings in components.

## 🚀 Deployment

This site is optimized for deployment on Vercel:

1. Connect your repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy!

---

**Built with ❤️ for Malaysian students**
