# 🚀 Getting Started with Animal Rescue Kochi Website

Welcome! This guide will help you get the website running locally and understand the project structure.

## ✅ Prerequisites

Before you begin, ensure you have:

- **Node.js 18+** installed ([Download here](https://nodejs.org/))
- **npm** or **yarn** package manager
- A code editor (VS Code recommended)
- Basic understanding of React/Next.js (helpful but not required)

Check your Node.js version:
```bash
node --version
# Should show v18.0.0 or higher
```

## 📦 Installation

### Step 1: Navigate to Project Directory

```bash
cd animal-rescue-kochi
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Next.js
- React
- TypeScript
- Tailwind CSS
- GSAP (scroll animations)
- Framer Motion (UI animations)
- Lucide React (icons)

### Step 3: Create Environment File

```bash
# Copy the example environment file
cp .env.example .env.local

# On Windows:
copy .env.example .env.local
```

For now, you can leave the environment variables as placeholders. Update them when you're ready to integrate real services.

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 🎨 What You'll See

When you first run the project, you'll see:

### ✅ Working Features
- Responsive floating navigation
- Scroll-triggered hero (with placeholder animation)
- Urgent rescue contact strip
- Adoption section with filterable animal cards
- Impact metrics board
- Beautiful footer
- Smooth animations and transitions
- Mobile-friendly design

### ⚠️ Placeholder Content
- Emergency phone numbers show `+91-XXXX-XXXXXX`
- Mock animal data (6 sample animals)
- Placeholder impact metrics
- Missing actual images (showing emoji fallbacks)
- Demo rescue stories

**This is expected!** The structure is ready; you just need to add your content.

## 📂 Project Structure Overview

```
animal-rescue-kochi/
├── app/                      # Next.js pages
│   ├── adopt/                # Adoption listing
│   ├── donate/               # Donation page
│   ├── report-an-animal/     # Rescue report form
│   ├── about/                # About organization
│   ├── contact/              # Contact page
│   └── page.tsx              # Homepage
│
├── components/               # Reusable UI components
│   ├── FloatingNavbar.tsx
│   ├── PuppySequenceHero.tsx
│   ├── AnimalCard.tsx
│   └── ...
│
├── data/                     # Mock data (REPLACE THIS)
│   ├── mockAnimals.ts        # Sample animal profiles
│   └── mockData.ts           # Sample metrics
│
├── types/                    # TypeScript definitions
│   └── index.ts              # Data type definitions
│
├── public/                   # Static files
│   └── images/               # Image assets
│       ├── puppy-sequence/   # Hero animation frames
│       ├── animals/          # Animal photos
│       └── ...
│
└── lib/                      # Utility functions
    └── utils.ts
```

## 🎯 First Steps

### 1. Replace Contact Information (5 minutes)

**File:** `/data/mockData.ts`

```typescript
// FIND:
const emergencyPhone = '+91-XXXX-XXXXXX';

// REPLACE WITH:
const emergencyPhone = '+91-YOUR-ACTUAL-NUMBER';
```

**Files to update:**
- `/data/mockData.ts`
- `/components/UrgentRescueStrip.tsx`
- `/components/StorybookFooter.tsx`
- `/app/contact/page.tsx`

### 2. Add Your First Real Animal (15 minutes)

**File:** `/data/mockAnimals.ts`

Replace one of the sample animals with a real one from your organization:

```typescript
{
  id: '1',
  slug: 'your-animal-name',
  name: 'Your Animal Name',
  species: 'dog', // or 'cat', 'puppy', 'kitten'
  sex: 'male', // or 'female'
  age: '2 years',
  location: 'Kochi',
  summary: 'A short, catchy personality description',
  personalityTags: [
    'Add fun',
    'personality traits',
    'that show character'
  ],
  // ... rest of the details
}
```

See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for detailed instructions.

### 3. Add Animal Photo (10 minutes)

1. Get a good quality photo of the animal
2. Resize to approximately 1200x1200px
3. Save as `/public/images/animals/[animal-name]-1.jpg`
4. Update the `coverImage` path in your animal data

Example:
```typescript
coverImage: '/images/animals/bruno-1.jpg',
```

### 4. Test Everything Works

Visit these pages to ensure everything loads:
- [Homepage](http://localhost:3000)
- [Adopt](http://localhost:3000/adopt)
- [Contact](http://localhost:3000/contact)
- [Donate](http://localhost:3000/donate)

## 🖼️ Adding the Puppy Hero Animation

The homepage hero has a scroll-triggered puppy animation. Currently, it shows a loading state because frames don't exist yet.

### Option 1: Temporary - Use Static Image
Create a single placeholder image until you get the full animation:

1. Create `/public/images/puppy-sequence/frame-001.webp`
2. Copy it 60 times (frame-001 through frame-060)
3. This will make the hero functional with a static image

### Option 2: Full Animation
Get 40-80 frames of an animated puppy:

**Hiring an animator:**
- Fiverr, Upwork (budget: $50-300)
- Provide the animation storyboard from the main spec
- Request WebP format, 1920x1080px

**Using AI tools:**
- Runway ML, Pika Labs
- Generate based on prompts
- Export as frame sequence

**Stop-motion video:**
- Film a real puppy doing cute movements
- Extract frames using video editing software
- Optimize to WebP format

## 🎨 Customizing Design

### Colors

Edit `/app/globals.css`:

```css
:root {
  --milk: #FFF9F1;      /* Background color */
  --cocoa: #342823;     /* Text color */
  --coral: #F46F65;     /* Primary buttons */
  /* ... change any color */
}
```

### Fonts

Currently using:
- **Display:** Bricolage Grotesque (headings)
- **Body:** Manrope (paragraphs)
- **Handwritten:** Patrick Hand (notes)

To change fonts, edit `/app/layout.tsx`.

### Component Styling

Each component uses Tailwind CSS classes. Example:

```tsx
// Change button color from coral to blue
<button className="bg-coral text-white">
  Donate
</button>

// Change to:
<button className="bg-blue-500 text-white">
  Donate
</button>
```

## 🔧 Common Tasks

### Adding a New Animal

1. Add data to `/data/mockAnimals.ts`
2. Add photos to `/public/images/animals/`
3. Verify on homepage and adoption page

### Updating Impact Metrics

1. Edit `/data/mockData.ts`
2. Update the numbers in `mockImpactMetrics`
3. Refresh homepage to see changes

### Adding a Rescue Story

1. Add to `mockRescueStories` in `/data/mockData.ts`
2. Add before/after photos to `/public/images/stories/`
3. Feature on homepage by setting `featured: true`

### Creating a New Page

```bash
# Create new directory
mkdir app/new-page

# Create page file
touch app/new-page/page.tsx
```

```tsx
// app/new-page/page.tsx
import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function NewPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />
      
      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="font-display text-5xl font-bold text-cocoa">
            Your New Page
          </h1>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
```

## 🐛 Troubleshooting

### "Module not found" errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Images not loading

1. Check file path is correct (case-sensitive!)
2. Ensure file exists in `/public/images/`
3. Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Port 3000 already in use

```bash
# Kill the process on port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
# Note the PID, then:
taskkill /PID [PID] /F

# Or use a different port:
npm run dev -- -p 3001
```

### TypeScript errors

```bash
# Check your tsconfig.json is correct
npm run type-check
```

### Styling not applying

```bash
# Restart dev server
# Stop: Ctrl+C
npm run dev
```

## 📚 Learning Resources

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

### Animations
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/docs/)

## 🚀 Ready for Next Steps?

Once you're comfortable with local development:

1. **Replace content:** See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)
2. **Add images:** Follow image specifications in `/public/images/README.md`
3. **Test everything:** Check all pages and features
4. **Deploy:** Follow [DEPLOYMENT.md](./DEPLOYMENT.md)

## 💬 Getting Help

### Check Documentation
1. [README.md](./README.md) - Project overview
2. [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) - Content replacement guide
3. [DEPLOYMENT.md](./DEPLOYMENT.md) - Production deployment
4. This file - Getting started

### Common Questions

**Q: Can I use this without knowing code?**
A: You can update content (text, images, contact info) without coding knowledge. For structural changes, you'll need some React/Next.js knowledge or hire a developer.

**Q: How much will it cost to run?**
A: Hosting on Vercel is free for non-commercial projects. You may need paid services for payment processing, email, and CMS (typically $0-50/month depending on usage).

**Q: Can I add a blog?**
A: Yes! You can add a `/app/blog/` directory and create blog pages. Consider integrating a CMS for easier content management.

**Q: Do I need a database?**
A: Not initially. The site works with static data files. As you grow, consider adding a CMS (Sanity, Contentful) for easier content management.

## 🎉 You're Ready!

You now have a beautiful, functional website ready for customization. Take it step by step:

1. ✅ Got it running locally
2. ⏭️ Replace contact information
3. ⏭️ Add real animals
4. ⏭️ Add images
5. ⏭️ Test everything
6. ⏭️ Deploy to production

**Remember:** Every rescued animal deserves a main-character ending. Your website will help make that happen! 🐕💕

---

**Need help?** Review the documentation files or consider hiring a developer familiar with Next.js to help customize further.
