# 🚀 Quick Reference Guide - Animal Rescue Kochi

Quick answers to common questions and tasks.

## 🏃 Getting Started in 5 Minutes

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# Visit: http://localhost:3000
```

That's it! The website is now running locally.

## 🔧 Common Tasks

### Add a New Animal

**File:** `/data/mockAnimals.ts`

```typescript
{
  id: 'unique-id',
  slug: 'animal-name',
  name: 'Animal Name',
  species: 'dog', // or 'cat', 'puppy', 'kitten'
  age: '2 years',
  summary: 'One fun sentence about personality',
  status: 'available',
  coverImage: '/images/animals/name-1.jpg',
  // ... rest of fields
}
```

**Then:** Add photo to `/public/images/animals/name-1.jpg`

### Update Contact Numbers

**Search for:** `+91-XXXX-XXXXXX` in all files

**Files to update:**
- `/data/mockData.ts`
- `/components/UrgentRescueStrip.tsx`
- `/components/StorybookFooter.tsx`
- `/app/contact/page.tsx`

### Change Colors

**File:** `/app/globals.css`

```css
:root {
  --milk: #FFF9F1;     /* Background */
  --cocoa: #342823;    /* Text */
  --coral: #F46F65;    /* Primary buttons */
  /* Change any color here */
}
```

### Update Impact Metrics

**File:** `/data/mockData.ts`

```typescript
export const mockImpactMetrics = {
  animalsUnderCare: 47,        // ← Update
  adoptionsThisYear: 89,       // ← Update
  vaccinationsCompleted: 234,  // ← Update
  // ... etc
};
```

### Add a Rescue Story

**File:** `/data/mockData.ts`

Add to `mockRescueStories` array, then add photos to `/public/images/stories/`

## 📁 Important File Locations

| What | Where |
|------|-------|
| Homepage | `/app/page.tsx` |
| Animal data | `/data/mockAnimals.ts` |
| Contact info | `/data/mockData.ts` |
| Colors | `/app/globals.css` |
| Navigation | `/components/FloatingNavbar.tsx` |
| Animal cards | `/components/AnimalCard.tsx` |
| Footer | `/components/StorybookFooter.tsx` |
| Images | `/public/images/` |

## 🎨 Design Tokens

### Colors
```
Milk:       #FFF9F1 (background)
Cocoa:      #342823 (text)
Coral:      #F46F65 (primary CTA)
Strawberry: #FF9BAD
Butter:     #FFD76A
Sky:        #A9DDF2
Grass:      #82B889
Biscuit:    #E9C490
Rescue:     #C94B45 (emergency)
```

### Fonts
```
Display:     Bricolage Grotesque (headings)
Body:        Manrope (paragraphs)
Handwritten: Patrick Hand (notes)
```

### Spacing
```
xs:  0.5rem (8px)
sm:  1rem   (16px)
md:  1.5rem (24px)
lg:  2.5rem (40px)
xl:  4rem   (64px)
2xl: 6rem   (96px)
```

## 🖼️ Image Specifications

### Puppy Sequence (Hero Animation)
- **Location:** `/public/images/puppy-sequence/`
- **Format:** WebP
- **Naming:** `frame-001.webp` to `frame-060.webp`
- **Size:** 1920x1080px
- **Quantity:** 40-80 frames

### Animal Photos
- **Location:** `/public/images/animals/`
- **Format:** JPG or WebP
- **Naming:** `animal-name-1.jpg`, `animal-name-2.jpg`
- **Size:** 1200x1200px minimum
- **Quantity:** 2-3 per animal

### Rescue Stories
- **Location:** `/public/images/stories/`
- **Naming:** `animal-name-before.jpg`, `animal-name-after.jpg`
- **Size:** 1200x800px

## 🔍 Search & Replace Guide

### Replace Placeholder Contact Info

**Find:** `+91-XXXX-XXXXXX`
**Replace with:** Your actual phone number
**Files:** Multiple (use global find/replace)

**Find:** `rescue@animalrescuekochi.org`
**Replace with:** Your verified email

**Find:** `PLACEHOLDER-REG-NUMBER`
**Replace with:** Your registration number

**Find:** `PLACEHOLDER`
**Replace with:** Actual information

## 🚀 Deployment Quick Commands

### Vercel (Recommended)
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Build Locally
```bash
npm run build
npm start
```

### Check for Errors
```bash
npm run build
# Fix any errors shown
```

## 📱 Testing Checklist

Quick test before launch:

- [ ] Homepage loads
- [ ] Can click through to animal profiles
- [ ] Mobile menu opens/closes
- [ ] Contact page shows correct info
- [ ] No broken images
- [ ] All links work
- [ ] Donate button goes to right place
- [ ] Report animal link works

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Or use different port:
npm run dev -- -p 3001
```

### Images Not Showing
1. Check file exists in `/public/images/`
2. Check filename matches exactly (case-sensitive!)
3. Hard refresh browser (Ctrl+Shift+R)

### Build Fails
```bash
# Clear everything and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Styling Not Working
1. Restart dev server (Ctrl+C, then `npm run dev`)
2. Check Tailwind class names are correct
3. Hard refresh browser

## 📊 Component Quick Reference

### Button Styles
```tsx
// Primary button
<button className="px-8 py-4 bg-coral text-white rounded-full">
  Click Me
</button>

// Secondary button
<button className="px-8 py-4 bg-white text-coral border-2 border-coral rounded-full">
  Click Me
</button>

// Emergency button
<button className="px-8 py-4 bg-rescue text-white rounded-full">
  Emergency
</button>
```

### Section Container
```tsx
<section className="py-16 md:py-24 bg-milk">
  <div className="max-w-7xl mx-auto px-6">
    {/* Content */}
  </div>
</section>
```

### Card
```tsx
<div className="bg-white rounded-3xl p-8 shadow-card">
  {/* Content */}
</div>
```

## 🎯 Priority Tasks

### Before Launch (Critical)
1. ✅ Replace phone numbers
2. ✅ Replace email addresses
3. ✅ Add 6-8 real animals
4. ✅ Add animal photos
5. ✅ Update social media links
6. ✅ Write privacy policy
7. ✅ Add registration number

### First Week
8. ⏳ Add puppy animation frames
9. ⏳ Create donation form
10. ⏳ Build rescue report form
11. ⏳ Add more animal profiles
12. ⏳ Write about page content

### Ongoing
13. 📝 Add rescue stories
14. 📝 Update impact metrics
15. 📝 Add happy endings photos
16. 📝 Create blog content

## 💡 Pro Tips

1. **Start small:** Add 6 animals first, then expand
2. **Use placeholders:** Launch with basic puppy hero, improve later
3. **Test mobile first:** Most rescue reports come from phones
4. **Real photos matter:** Better authentic phone pics than fake stock photos
5. **Update weekly:** Keep animal listings current
6. **Monitor forms:** Check submissions daily
7. **Backup regularly:** Keep copies of content

## 📞 Who to Contact For

| Need | Solution |
|------|----------|
| Code changes | Hire Next.js developer |
| Design tweaks | Tailwind CSS knowledge |
| Content updates | Anyone can edit `/data/` files |
| Image editing | Graphic designer or Canva |
| Animation | Motion designer or animator |
| Legal documents | Lawyer (privacy policy, etc.) |
| Payment setup | Razorpay/Stripe support |
| Hosting | Vercel support |

## 🎓 Learning Resources

### For Content Updates
- [Markdown Guide](https://www.markdownguide.org/) - For writing
- [Canva](https://www.canva.com/) - For image editing

### For Code Changes
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### For Deployment
- [Vercel Docs](https://vercel.com/docs)
- [Domain Setup Guide](https://vercel.com/docs/concepts/projects/domains)

## 📋 Pre-Launch Checklist (Short Version)

- [ ] Real contact numbers added
- [ ] Real email addresses added
- [ ] 6+ animals with photos
- [ ] Social media links verified
- [ ] Privacy policy written
- [ ] Terms written
- [ ] Build succeeds (`npm run build`)
- [ ] Tested on mobile
- [ ] All links work
- [ ] Domain configured
- [ ] SSL certificate active

## 🎉 You're Ready!

With this reference guide, you have quick access to everything you need. Remember:

1. Start with content replacement
2. Test thoroughly
3. Launch with basics
4. Improve over time

**Every rescued animal deserves a main-character ending. Your website will help make that happen!** 🐕💕

---

**Quick links to documentation:**
- Full overview: [README.md](./README.md)
- Getting started: [GETTING_STARTED.md](./GETTING_STARTED.md)
- Content guide: [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)
- Deployment: [DEPLOYMENT.md](./DEPLOYMENT.md)
- Launch checklist: [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md)
- Project summary: [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
