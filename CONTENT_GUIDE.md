# 📝 Content Guide - Animal Rescue Kochi

This guide helps you replace placeholder content with real information for your organization.

## 🎯 Priority Order

### 🔴 Critical (Replace Before Launch)

These must be updated before the website goes live:

#### 1. Contact Information
**Location:** Multiple files
**Search for:** `+91-XXXX-XXXXXX`, `rescue@animalrescuekochi.org`

**Files to update:**
- `/components/UrgentRescueStrip.tsx`
- `/components/StorybookFooter.tsx`
- `/app/contact/page.tsx`
- `/data/mockData.ts`

**What to replace:**
```typescript
// Emergency hotline (visible prominently on homepage)
const emergencyPhone = '+91-XXXX-XXXXXX'; // ← Replace with real number

// WhatsApp for rescue reports
const whatsappNumber = '+91-XXXX-XXXXXX'; // ← Replace with real WhatsApp

// General inquiry email
const email = 'rescue@animalrescuekochi.org'; // ← Verify or update
```

#### 2. Organization Details
**Location:** `/data/mockData.ts`

```typescript
export const orgInfo = {
  registrationNumber: 'PLACEHOLDER-REG-NUMBER', // ← Add actual registration
  establishedYear: 'PLACEHOLDER', // ← Add founding year (e.g., '2015')
  mission: 'Your actual mission statement',
};
```

#### 3. Social Media Links
**Location:** `/data/mockData.ts`, `/components/StorybookFooter.tsx`

```typescript
socialMedia: {
  instagram: 'https://instagram.com/animalrescuekochi', // ← Verify handle
  facebook: 'https://facebook.com/animalrescuekochi', // ← Verify page URL
}
```

### 🟡 Important (Replace Within First Week)

#### 4. Animal Profiles
**Location:** `/data/mockAnimals.ts`

Currently has 6 sample animals (Pepper, Mango, Bruno, Luna, Cookie, Simba).

**How to add real animals:**

```typescript
{
  id: 'unique-id',
  slug: 'animal-name', // URL-friendly (e.g., 'bruno')
  name: 'Bruno',
  species: 'dog', // 'dog', 'cat', 'puppy', 'kitten'
  sex: 'male', // 'male' or 'female'
  age: '5 years', // Human-readable age
  size: 'large', // 'small', 'medium', 'large'
  location: 'Kakkanad', // Where animal currently is
  
  // Short one-liner that shows personality
  summary: 'Gentle giant, professional nap coordinator',
  
  // 2-4 personality traits (be creative and fun!)
  personalityTags: [
    'Senior sweetheart',
    'Champion sleeper',
    'Loves slow walks',
    'Will supervise everything you cook'
  ],
  
  energyLevel: 'low', // 'low', 'moderate', 'high', 'very-high'
  goodWithChildren: true, // true, false, or 'unknown'
  goodWithDogs: true,
  goodWithCats: true,
  vaccinated: true,
  sterilized: true,
  
  // Optional: Any special needs or medical notes
  specialNeeds: 'Mild arthritis, needs soft bedding',
  medicalNotes: 'On daily joint supplements',
  
  // What kind of home would be perfect
  idealHome: 'A calm home looking for a gentle companion...',
  
  // Their rescue story (optional but powerful)
  rescueStory: 'Bruno was abandoned when his family moved...',
  
  status: 'available', // 'available', 'pending', 'adopted', 'in-treatment', 'fostered'
  featured: true, // Show on homepage?
  
  // Images (add to /public/images/animals/)
  coverImage: '/images/animals/bruno-1.jpg',
  galleryImages: [
    '/images/animals/bruno-1.jpg',
    '/images/animals/bruno-2.jpg',
  ],
  
  rescuedDate: '2025-11-20', // ISO date format
  
  // Fun ratings (1-5, optional but adds personality)
  cuddleLevel: 5,
  chaosLevel: 1,
  snackMotivation: 3,
  
  // Foster's observations (optional, adds authenticity)
  fosterNotes: 'Bruno greets you with the gentlest tail wag every time you come home.'
}
```

**Photography tips:**
- Show their eyes and expressions
- Natural lighting works best
- Capture personality, not just appearance
- Multiple angles (sitting, playing, resting)
- Avoid scary or sad contexts

#### 5. Impact Metrics
**Location:** `/data/mockData.ts`

```typescript
export const mockImpactMetrics: ImpactMetrics = {
  animalsUnderCare: 47, // ← Current number in your care
  adoptionsThisYear: 89, // ← Total adoptions this calendar year
  vaccinationsCompleted: 234, // ← Total vaccinations completed
  sterilizationsSupported: 156, // ← Total sterilizations done
  mealsFundedThisMonth: 1420, // ← Approximate meals this month
  animalsNeedingFoster: 12, // ← Current animals needing foster homes
};
```

**Update frequency:** Weekly or monthly

#### 6. Recent Updates
**Location:** `/data/mockData.ts`

```typescript
export const mockRecentUpdates: RecentUpdate[] = [
  {
    id: '1',
    message: 'Bruno completed surgery', // ← Real update
    timestamp: '2 hours ago', // ← Relative time
    type: 'surgery', // 'surgery', 'foster', 'vaccination', 'adoption', 'rescue'
  },
  // Add more...
];
```

**Update frequency:** Daily or as events happen

### 🟢 Good to Have (Ongoing Content)

#### 7. Rescue Transformation Stories
**Location:** `/data/mockData.ts`

These are your most powerful storytelling tools!

```typescript
{
  id: 'unique-story-id',
  slug: 'pepper-transformation',
  animalName: 'Pepper',
  title: 'From Fear to Trust',
  
  // One powerful sentence
  summary: 'When Pepper arrived, she slept sitting up because she was afraid to relax...',
  
  beforeImage: '/images/stories/pepper-before.jpg',
  afterImage: '/images/stories/pepper-after.jpg',
  
  rescueDate: '2025-09-15',
  adoptionDate: '2025-12-20', // Optional if adopted
  
  // Full story (3-5 paragraphs)
  story: `Pepper was found cowering under a parked car...
  
  [Tell the journey]
  
  Today, Pepper lives her best life...`,
  
  currentStatus: 'Living her best life with her forever family',
  featured: true, // Show on homepage?
}
```

**Story structure that works:**
1. **Before:** The rescue moment (avoid graphic details)
2. **During:** The transformation journey
3. **After:** Current happy status
4. **Emotion:** Focus on hope, not sadness

#### 8. Happy Endings Gallery
**Location:** `/data/mockData.ts`

Quick celebration posts for adopted animals:

```typescript
{
  id: 'unique-id',
  animalName: 'Max',
  image: '/images/happy-endings/max.jpg',
  caption: 'Adopted February 2026', // or fun caption like "Failed foster successfully"
  adoptionDate: '2026-02-15',
}
```

**Caption ideas:**
- "Adopted [Month Year]"
- "Now answers to [Funny Name]"
- "Failed foster successfully"
- "Claims every pillow in the house"
- "Finally found her people"
- "Living his best life"

#### 9. About Page Content
**Location:** `/app/about/page.tsx`

**What to include:**
- **Origin story:** How and why ARK was founded
- **Mission statement:** What drives your work
- **Values:** What principles guide your decisions
- **Approach:** How you handle rescues
- **Team:** Key people (optional)
- **Partners:** Veterinarians, clinics, supporters
- **Achievements:** Major milestones
- **Future goals:** Where you're heading

**Tone:** Warm, authentic, mission-driven (not corporate)

#### 10. Transparency Documents
**Location:** `/app/transparency/page.tsx`

**Documents to add:**
- Registration certificate (PDF)
- Annual reports (PDF for each year)
- Financial statements (PDF for each year)
- Adoption policy (PDF)
- Foster policy (PDF)
- Volunteer guidelines (PDF)

**Financial breakdown:**
- % spent on medical care
- % spent on food and shelter
- % spent on operations
- % spent on awareness/education

**Be honest and clear** - this builds trust.

#### 11. Privacy Policy & Terms
**Location:** `/app/privacy/page.tsx`, `/app/terms/page.tsx`

**Required sections for Privacy Policy:**
- What information you collect (forms, donations, etc.)
- How you use the information
- How you store and protect it
- Third-party services (payment gateways, analytics)
- User rights (access, deletion, etc.)
- Contact for privacy concerns

**Consult a legal advisor** for proper wording, especially regarding:
- Payment data handling
- GDPR compliance (if applicable)
- Indian data protection laws
- Liability limitations

## 📸 Image Asset Guide

### Puppy Sequence Hero Animation

**What:** 40-80 frames showing a puppy going through an adorable animation

**Location:** `/public/images/puppy-sequence/`

**Naming:** `frame-001.webp`, `frame-002.webp`, ..., `frame-060.webp`

**Specifications:**
- Format: WebP (for performance)
- Resolution: 1920x1080px
- Consistent size across all frames
- Optimized (aim for <100KB per frame)

**Animation ideas:**
1-5. Puppy sitting, gradually tilting head
6-10. Puppy winking and tail starting to wag
11-15. Raising paw to wave
16-20. Small happy jump
21-25. Heart appearing
26-30. Settling down beside illustrated house

**Production options:**
- Hire an illustrator/animator
- Use AI animation tools (Runway, Pika)
- Record real puppy video and extract frames
- Commission from freelancer (Fiverr, Upwork)

### Animal Profile Photos

**Minimum per animal:** 2-3 photos
**Recommended:** 3-5 photos

**Photo types:**
1. **Hero shot:** Clear face, good expression (cover image)
2. **Full body:** Shows size and build
3. **Personality shot:** Playing, resting, or doing something characteristic

**Technical specs:**
- Format: JPG or WebP
- Minimum resolution: 1200x1200px
- Aspect ratio: Square (1:1) or 4:3 preferred
- Good lighting, clear focus
- Authentic, not overly edited

**Photography tips:**
- Get down to their eye level
- Use natural light when possible
- Capture genuine moments
- Show their environment
- Multiple expressions/angles

### Rescue Story Photos

**Before photo guidelines:**
- Show reality, but maintain dignity
- Avoid graphic injury close-ups
- Focus on eyes/expression
- Don't exploit suffering for donations

**After photo guidelines:**
- Happy, healthy, confident
- Similar angle to before photo (when possible)
- Natural, authentic moments
- Show transformation, not perfection

### Happy Endings Photos

**Style:** Candid, joyful, celebratory

**Include:**
- Adopted animal in new home
- With new family (if they consent)
- Doing happy activities
- Comfortable and relaxed

## ✍️ Writing Style Guide

### Voice & Tone

**DO:**
- ✅ Be warm and human
- ✅ Show personality
- ✅ Tell individual stories
- ✅ Use specific details
- ✅ Be honest about challenges
- ✅ Focus on hope and transformation
- ✅ Use playful language (where appropriate)

**DON'T:**
- ❌ Use corporate NGO language ("making a difference," "together we can")
- ❌ Guilt-trip readers
- ❌ Exploit animal suffering
- ❌ Over-promise outcomes
- ❌ Use generic stock phrases
- ❌ Be overly cute during serious moments

### Animal Descriptions

**Great examples:**
- "Professional sock thief with a PhD in belly rubs"
- "Tiny criminal with enormous heart"
- "Local branch manager of zoomies"
- "Will supervise everything you cook"

**Personality tags should:**
- Show unique character
- Be specific, not generic
- Balance humor with honesty
- Avoid comparing to human children
- Include behavioral quirks

### Rescue Stories

**Structure:**
1. **Hook:** Compelling opening sentence
2. **Context:** How you found them
3. **Journey:** The transformation
4. **Resolution:** Where they are now
5. **Emotion:** Why this matters

**Length:** 200-500 words (readable but meaningful)

**Focus on:**
- Individual character
- Specific moments
- Emotional truth
- Hope and dignity

## 🔄 Content Update Schedule

### Daily
- Check rescue report submissions
- Monitor donation confirmations
- Review error logs

### Weekly
- Update animal availability status
- Add new animal profiles
- Post recent updates
- Update happy endings gallery

### Monthly
- Update impact metrics
- Add new rescue stories
- Review and optimize animal descriptions
- Check all contact info still accurate

### Quarterly
- Major content review
- Update About page
- Add new transparency documents
- Performance and SEO audit

### Yearly
- Annual report
- Financial statements
- Full website content audit
- Major feature additions

## 🚨 Content Red Flags

**Never publish content that:**
- Uses graphic injury photos without warning
- Exploits animal suffering for emotional manipulation
- Makes unsubstantiated medical claims
- Guarantees adoption outcomes
- Includes unverified statistics
- Contains copyright violations
- Violates donor privacy
- Misrepresents organizational capabilities
- Uses guilt-based fundraising tactics

## 💡 Content Ideas

### Blog/Stories Section (Future)
- Individual rescue journeys
- Foster family experiences
- Adoption success check-ins
- Responsible pet ownership tips
- Behind-the-scenes rescue operations
- Volunteer spotlights
- Community education posts

### Social Media Integration
- Instagram: Daily animal moments
- Facebook: Longer rescue stories, events
- Cross-link to website profiles
- Share happy endings
- Emergency rescue alerts

## 📞 Getting Help

**Content too overwhelming?**

Consider hiring:
- **Content writer:** For About page, policies, stories
- **Photographer:** For professional animal photography
- **Illustrator/Animator:** For puppy sequence
- **Copywriter:** For compelling animal descriptions
- **Legal advisor:** For policies and compliance

**Freelancer platforms:**
- Upwork, Fiverr, Freelancer.com
- Local photography students
- Veterinary school partnerships
- Animal welfare community volunteers

---

**Remember:** Authentic, honest content builds trust. Don't rush perfection. Start with real stories and real animals, and refine as you go.

**Your most powerful content** is the truth about the lives you save and the transformations you witness. Let that shine through! 💕🐕
