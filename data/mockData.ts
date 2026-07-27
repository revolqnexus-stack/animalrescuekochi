// MOCK DATA - Replace with real data from CMS or API
// All placeholder data clearly marked for easy replacement

import { ImpactMetrics, RecentUpdate, HappyEnding, RescueStory } from '@/types';

// PLACEHOLDER: Replace with live data
export const mockImpactMetrics: ImpactMetrics = {
  animalsUnderCare: 47,
  adoptionsThisYear: 89,
  vaccinationsCompleted: 234,
  sterilizationsSupported: 156,
  mealsFundedThisMonth: 1420,
  animalsNeedingFoster: 12,
};

// PLACEHOLDER: Replace with real-time updates
export const mockRecentUpdates: RecentUpdate[] = [
  {
    id: '1',
    message: 'Bruno completed surgery',
    timestamp: '2 hours ago',
    type: 'surgery',
  },
  {
    id: '2',
    message: 'Two puppies entered foster care',
    timestamp: '5 hours ago',
    type: 'foster',
  },
  {
    id: '3',
    message: 'Luna received her first vaccination',
    timestamp: '1 day ago',
    type: 'vaccination',
  },
  {
    id: '4',
    message: 'Three animals found homes this weekend',
    timestamp: '2 days ago',
    type: 'adoption',
  },
];

// PLACEHOLDER: Replace with actual happy ending photos and stories
export const mockHappyEndings: HappyEnding[] = [
  {
    id: '1',
    animalName: 'Max',
    image: '/images/happy-endings/max.jpg',
    caption: 'Adopted February 2026',
    adoptionDate: '2026-02-15',
  },
  {
    id: '2',
    animalName: 'Whiskers',
    image: '/images/happy-endings/whiskers.jpg',
    caption: 'Now answers to Professor Barks',
    adoptionDate: '2026-01-20',
  },
  {
    id: '3',
    animalName: 'Bella',
    image: '/images/happy-endings/bella.jpg',
    caption: 'Failed foster successfully',
    adoptionDate: '2025-12-10',
  },
  {
    id: '4',
    animalName: 'Rocky',
    image: '/images/happy-endings/rocky.jpg',
    caption: 'Claims every pillow in the house',
    adoptionDate: '2026-03-01',
  },
  {
    id: '5',
    animalName: 'Mittens',
    image: '/images/happy-endings/mittens.jpg',
    caption: 'Finally found her people',
    adoptionDate: '2026-02-28',
  },
];

// PLACEHOLDER: Featured rescue transformation stories
export const mockRescueStories: RescueStory[] = [
  {
    id: '1',
    slug: 'pepper-transformation',
    animalName: 'Pepper',
    title: 'From Fear to Trust',
    summary: 'When Pepper arrived, she slept sitting up because she was afraid to relax. Three months later, she occupies an entire king-sized bed.',
    beforeImage: '/images/stories/pepper-before.jpg',
    afterImage: '/images/stories/pepper-after.jpg',
    rescueDate: '2025-09-15',
    adoptionDate: '2025-12-20',
    story: `Pepper was found cowering under a parked car on a busy street. She was malnourished, covered in ticks, and terrified of humans. 

Every time someone approached, she would tremble and try to make herself smaller. It broke our hearts.

The first week at the shelter, Pepper refused to eat unless no one was watching. She slept sitting up, never fully relaxing. Our team knew she needed special care.

Slowly, with patience and gentle handling, Pepper began to understand that not all humans would hurt her. The turning point came when she accepted her first treat from a volunteer's hand.

Three months later, Pepper transformed into a confident, happy dog. She learned to play, to wag her tail, to ask for belly rubs. When her adopters met her, it was love at first sight.

Today, Pepper lives in a home where she's cherished. She sleeps sprawled across the entire bed, completely at peace. Her transformation reminds us why we do this work.`,
    currentStatus: 'Living her best life with her forever family',
    featured: true,
  },
];

// PLACEHOLDER: Contact information - VERIFY BEFORE GOING LIVE
export const contactInfo = {
  emergencyHotline: '+91-XXXX-XXXXXX', // PLACEHOLDER: Add verified rescue hotline
  whatsapp: '+91-XXXX-XXXXXX', // PLACEHOLDER: Add verified WhatsApp number
  email: 'rescue@animalrescuekochi.org', // PLACEHOLDER: Verify email
  address: 'Kochi, Kerala, India', // PLACEHOLDER: Add actual address if public
  socialMedia: {
    instagram: 'https://instagram.com/animalrescuekochi', // PLACEHOLDER: Verify handle
    facebook: 'https://facebook.com/animalrescuekochi', // PLACEHOLDER: Verify page
  },
};

// PLACEHOLDER: Organization information - VERIFY ALL DETAILS
export const orgInfo = {
  registrationNumber: 'PLACEHOLDER-REG-NUMBER', // PLACEHOLDER: Add actual registration
  establishedYear: 'PLACEHOLDER', // PLACEHOLDER: Add founding year
  mission: 'To rescue, rehabilitate, and rehome abandoned, injured, and vulnerable animals while promoting responsible animal welfare in our community.',
};
