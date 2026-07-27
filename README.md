# Animal Rescue Kochi Website

A modern, emotionally engaging website for Animal Rescue Kochi - designed to feel like a warm illustrated storybook while maintaining serious rescue platform functionality.

## 🎨 Design Philosophy

> "Every rescued animal deserves a main-character ending."

This website treats animals as individual characters with stories, not as catalogue inventory. The design combines:

- **Warm illustrated storybook aesthetic**
- **Joyful scrapbook of rescued animals**
- **Premium modern editorial website**
- **Serious rescue platform hidden inside an irresistibly adorable experience**

## 🚀 Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **GSAP with ScrollTrigger** for scroll animations (including puppy sequence)
- **Framer Motion** for interface transitions and micro-interactions
- **Lucide React** for icons
- **Next/Image** for optimized imagery

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 🗂️ Project Structure

```
animal-rescue-kochi/
├── app/                          # Next.js app directory
│   ├── adopt/                    # Adoption listing pages
│   ├── donate/                   # Donation page
│   ├── report-an-animal/         # Emergency report form
│   ├── foster/                   # Foster program information
│   ├── volunteer/                # Volunteer opportunities
│   ├── rescue-stories/           # Transformation stories
│   ├── about/                    # About ARK
│   ├── contact/                  # Contact information
│   ├── transparency/             # Financial transparency
│   ├── privacy/                  # Privacy policy
│   ├── terms/                    # Terms of service
│   ├── layout.tsx                # Root layout with fonts & metadata
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles & design tokens
│
├── components/                   # Reusable React components
│   ├── FloatingNavbar.tsx        # Sticky navigation with mobile menu
│   ├── PuppySequenceHero.tsx     # Canvas-based frame animation hero
│   ├── UrgentRescueStrip.tsx     # Emergency contact strip
│   ├── AdoptionSection.tsx       # Featured animals with filters
│   ├── AnimalCard.tsx            # Individual animal card component
│   ├── ImpactBoard.tsx           # Live metrics and updates
│   ├── SectionHeading.tsx        # Consistent section headers
│   └── StorybookFooter.tsx       # Footer with cute closing
│
├── data/                         # Mock data (replace with CMS/API)
│   ├── mockAnimals.ts            # Sample animal profiles
│   └── mockData.ts               # Impact metrics, contact info, etc.
│
├── types/                        # TypeScript type definitions
│   └── index.ts                  # All data types for the site
│
├── public/                       # Static assets
│   └── images/
│       ├── puppy-sequence/       # Frame-by-frame animation (frame-001.webp to frame-060.webp)
│       ├── animals/              # Animal profile photos
│       ├── stories/              # Before/after rescue photos
│       └── happy-endings/        # Adopted animal celebration photos
│
└── README.md                     # You are here
```

## 🎯 Key Features Implemented

### ✅ Homepage
- **Puppy Sequence Hero**: Canvas-based scroll-triggered frame animation (60 frames)
- **Urgent Rescue Strip**: Prominent emergency contact section
- **Adoption Section**: Filterable featured animals with personality-driven cards
- **Impact Board**: Real-time metrics and recent updates
- **Responsive Navigation**: Floating pill navbar with scrapbook mobile menu
- **Storybook Footer**: Complete site navigation with cute closing element

### ✅ Design System
- **Custom Color Palette**: Milk, Cocoa, Coral, Strawberry, Butter, Sky, Grass, Biscuit
- **Typography**: Bricolage Grotesque (display), Manrope (body), Patrick Hand (handwritten notes)
- **Micro-interactions**: Hover effects, subtle animations, sticker shadows
- **Accessibility**: Focus states, reduced motion support, semantic HTML
- **Paper Texture**: Subtle noise overlay for warmth

## 🖼️ Image Requirements

### Puppy Sequence Animation

Place **40-80 numbered frames** in `/public/images/puppy-sequence/`:

```
/public/images/puppy-sequence/frame-001.webp
/public/images/puppy-sequence/frame-002.webp
...
/public/images/puppy-sequence/frame-060.webp
```

**Specifications:**
- Format: WebP (for performance)
- Resolution: 1920x1080px recommended
- Consistent aspect ratio across all frames
- Optimized file size (aim for <100KB per frame)

**Animation Sequence Ideas:**
1. Puppy sitting calmly
2-3. Head begins tilting
4. Eyes become curious
5. Puppy winks
6. Tail begins wagging
7. Puppy raises one paw
8. Puppy waves
9. Puppy performs tiny happy jump
10. Heart appears beside puppy
11-12. Puppy settles beside illustrated house

### Animal Profile Photos

`/public/images/animals/[animal-name]-[number].jpg`

- High-quality photographs showing personality
- Multiple angles per animal (minimum 2-3 photos)
- Warm, natural lighting
- Focus on eyes and expressions

### Rescue Stories

`/public/images/stories/[animal-name]-before.jpg`
`/public/images/stories/[animal-name]-after.jpg`

- Before: Show dignity even in difficult conditions (avoid graphic injury photos)
- After: Healthy, happy transformation photos
- Same animal, similar angle when possible

## 📊 Data Management

### Current: Mock Data

All data is currently stored in TypeScript files:

- `/data/mockAnimals.ts` - Sample animal profiles
- `/data/mockData.ts` - Impact metrics, contact info, updates

### Recommended: CMS Integration

Replace mock data with a headless CMS:

**Recommended Options:**
- **Sanity**: Excellent for image-heavy content, real-time preview
- **Contentful**: Strong content modeling, good API
- **Strapi**: Self-hosted, full control
- **Payload CMS**: Modern, TypeScript-native

**Migration Path:**
1. Create CMS schema matching TypeScript types in `/types/index.ts`
2. Replace import statements from `/data/*` with CMS fetch functions
3. Update `page.tsx` files to fetch from CMS
4. Implement ISR (Incremental Static Regeneration) for performance

## 🔧 Configuration Checklist

Before going live, replace all placeholder data:

### ⚠️ Critical Placeholders

- [ ] **Emergency Contact Numbers** (search for `+91-XXXX-XXXXXX`)
- [ ] **Email Addresses** (search for `rescue@animalrescuekochi.org`)
- [ ] **WhatsApp Number** (search for `whatsappNumber`)
- [ ] **Social Media Links** (Instagram, Facebook URLs)
- [ ] **Registration Number** (search for `PLACEHOLDER-REG-NUMBER`)
- [ ] **Organization Address** (if publicly shareable)
- [ ] **Payment Gateway Integration** (UPI, Razorpay, etc.)
- [ ] **Google Analytics / Tracking** (add to layout.tsx)

### 📝 Content Updates

- [ ] Replace all mock animal data with real profiles
- [ ] Update impact metrics with actual numbers
- [ ] Add real rescue transformation stories
- [ ] Replace happy ending photos with actual adopted animals
- [ ] Write actual about/history content
- [ ] Create transparency documents (annual reports, financial info)
- [ ] Write privacy policy and terms of service
- [ ] Set up newsletter/mailing list integration

### 🖼️ Visual Assets

- [ ] Add organization logo (replace Heart icon in navbar)
- [ ] Create and add puppy sequence frames (40-80 images)
- [ ] Add real animal photography
- [ ] Add before/after rescue photos
- [ ] Add team member photos (if including team section)
- [ ] Create favicons and social sharing images

## 🎨 Customization Guide

### Colors

Edit colors in `app/globals.css`:

```css
:root {
  --milk: #FFF9F1;      /* Primary background */
  --cocoa: #342823;     /* Main text */
  --coral: #F46F65;     /* Primary CTA */
  --strawberry: #FF9BAD;
  --butter: #FFD76A;
  --sky: #A9DDF2;
  --grass: #82B889;
  --biscuit: #E9C490;
  --rescue: #C94B45;    /* Emergency/urgent */
}
```

### Typography

Fonts are loaded in `app/layout.tsx`. To change:

```tsx
// Replace Manrope
import { YourFont } from "next/font/google";

// Update Google Fonts link for display/handwritten fonts
```

### Animations

- **Puppy sequence**: Edit `components/PuppySequenceHero.tsx`
- **Hover effects**: Edit individual component files
- **Scroll animations**: Use GSAP/Framer Motion in components

## 📱 Mobile Optimization

The site is built mobile-first with:

- Touch-friendly tap targets (minimum 44px)
- Optimized image loading
- Responsive navigation
- Thumb-friendly controls
- No horizontal overflow
- Fast Core Web Vitals

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- Reduced motion support (respects `prefers-reduced-motion`)
- Sufficient color contrast
- Alt text for images
- Skip to content links

## 🚀 Performance

### Optimization Checklist

- [ ] Compress all images (use WebP/AVIF)
- [ ] Implement lazy loading for below-fold content
- [ ] Preload critical puppy sequence frames only
- [ ] Use `next/image` for automatic optimization
- [ ] Minimize JavaScript bundle size
- [ ] Implement ISR for animal listings
- [ ] Set up CDN for static assets
- [ ] Configure caching headers

### Target Metrics

- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1

## 🔐 Security Considerations

- Never commit real contact numbers, emails, or API keys to git
- Use environment variables for sensitive configuration
- Sanitize all user input (especially in report forms)
- Implement rate limiting on form submissions
- Use HTTPS in production
- Regular dependency updates

## 📋 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables

Create `.env.local`:

```env
# CMS
NEXT_PUBLIC_CMS_URL=your-cms-url
CMS_API_KEY=your-api-key

# Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Payments (if applicable)
RAZORPAY_KEY_ID=your-key
RAZORPAY_SECRET=your-secret
```

## 🤝 Contributing

When adding features:

1. Match the existing design language
2. Maintain the warm, personality-driven tone
3. Test on mobile devices
4. Follow accessibility guidelines
5. Keep performance in mind
6. Add TypeScript types for new data structures

## 📞 Support

For questions about this codebase or customization:

- Review component files for inline comments
- Check TypeScript types in `/types/index.ts`
- Reference this README for structure and patterns

## 🎉 What's Next?

### Immediate Priorities

1. **Add Real Images**: Populate `/public/images/` with actual photos
2. **Replace Contact Info**: Update all placeholder phone/email
3. **Connect CMS**: Migrate from mock data to real content management
4. **Form Integration**: Build functional report and donation forms
5. **Payment Gateway**: Integrate UPI/Razorpay/Stripe for donations

### Future Enhancements

- Animal profile pages with full details
- Advanced filtering and search
- Foster application system
- Volunteer management dashboard
- Success stories blog
- Email newsletter integration
- Multi-language support
- Dark mode (if requested by users)

---

**Built with 💕 for the animals of Animal Rescue Kochi**

*May every rescued animal find their main-character ending.*
