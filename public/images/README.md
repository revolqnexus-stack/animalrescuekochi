# Image Assets Directory

This directory contains all visual assets for the Animal Rescue Kochi website.

## 📂 Directory Structure

### `/puppy-sequence/`
Frame-by-frame animation for hero section scroll animation.

**Required files:**
```
frame-001.webp
frame-002.webp
...
frame-060.webp
```

**Specifications:**
- Format: WebP (optimized for web)
- Recommended resolution: 1920x1080px
- Consistent aspect ratio across all frames
- File size: < 100KB per frame (optimize for performance)
- Total frames: 40-80 (currently configured for 60)

**Animation sequence ideas:**
1. Puppy sitting calmly, looking at camera
2-3. Head begins to tilt
4. Eyes show curiosity
5. Puppy winks
6. Tail starts wagging
7. Puppy raises one paw
8. Waves the paw
9. Small happy jump
10. Heart emoji appears
11-12. Puppy settles next to illustrated house

### `/animals/`
Profile photographs for adoptable animals.

**Naming convention:**
```
[animal-slug]-1.jpg    (primary cover photo)
[animal-slug]-2.jpg    (gallery photo)
[animal-slug]-3.jpg    (gallery photo)
```

**Examples:**
- pepper-1.jpg
- pepper-2.jpg
- mango-1.jpg
- bruno-1.jpg

**Specifications:**
- Format: JPG or WebP
- Resolution: 1200x1200px minimum
- Aspect ratio: Square or 4:3 recommended
- Show animal's personality and eyes clearly
- Natural lighting preferred

### `/stories/`
Before-and-after transformation photos for rescue stories.

**Naming convention:**
```
[animal-name]-before.jpg
[animal-name]-after.jpg
```

**Examples:**
- pepper-before.jpg
- pepper-after.jpg

**Guidelines:**
- Focus on transformation and dignity
- Avoid graphic injury photos
- Similar angles/perspectives when possible
- Show emotional progress

### `/happy-endings/`
Celebration photos of adopted animals with their new families.

**Naming convention:**
```
[animal-name].jpg
```

**Examples:**
- max.jpg
- bella.jpg
- whiskers.jpg

**Style:**
- Joyful, candid moments
- Polaroid/scrapbook aesthetic
- Animals with adopters welcome
- Natural, happy expressions

## 🎨 Image Optimization Tips

1. **Compress before uploading:**
   - Use tools like TinyPNG, Squoosh, or ImageOptim
   - Target 70-80% quality for JPGs
   - Use WebP when possible

2. **Proper dimensions:**
   - Don't upload images larger than displayed size
   - Use Next.js Image component for automatic optimization

3. **Alt text:**
   - Always provide descriptive alt text in code
   - Describe what makes each animal unique

4. **Performance:**
   - Lazy load images below the fold
   - Preload critical hero images only
   - Use responsive image sizes

## 📸 Photo Guidelines

### DO:
- ✅ Show personality and character
- ✅ Capture genuine expressions
- ✅ Use natural lighting
- ✅ Focus on eyes and facial expressions
- ✅ Include environmental context
- ✅ Show animals being comfortable

### DON'T:
- ❌ Use graphic injury photos on homepage
- ❌ Over-edit or filter heavily
- ❌ Include identifiable people without permission
- ❌ Use stock photos of random animals
- ❌ Show animals in distress

## 🔄 Replacing Placeholder Data

Currently, the website displays fallback emojis when images are missing:
- Dogs: 🐕
- Cats: 🐱

To replace with real photos:

1. Add images to appropriate directory
2. Update filename references in `/data/mockAnimals.ts`
3. Ensure filenames match exactly (case-sensitive)
4. Test on mobile and desktop

## 📱 Mobile Considerations

- Images should look good at small sizes
- Critical details should be visible when cropped
- Test on actual mobile devices
- Ensure fast loading on 3G/4G networks

## 🚀 Deployment Checklist

Before going live:
- [ ] All puppy sequence frames uploaded (40-80 frames)
- [ ] At least 6-8 animal profile photos
- [ ] 2-3 transformation stories with before/after
- [ ] 5+ happy ending photos
- [ ] All images optimized and compressed
- [ ] Alt text added in code for all images
- [ ] Mobile loading tested

---

**Current Status:** Placeholder structure created. Real images needed.
