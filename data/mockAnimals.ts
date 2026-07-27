// MOCK DATA - Replace with CMS or API integration
// This file contains sample animal data for demonstration purposes

import { Animal } from '@/types';

export const mockAnimals: Animal[] = [
  {
    id: '1',
    slug: 'pepper',
    name: 'Pepper',
    species: 'dog',
    sex: 'female',
    age: '3 years',
    size: 'medium',
    location: 'Kochi',
    summary: 'Professional sock thief with a PhD in belly rubs',
    personalityTags: [
      'Certified couch potato',
      'Loves car rides',
      'Expert at guilt trips',
      'Treat-powered philosopher'
    ],
    energyLevel: 'moderate',
    goodWithChildren: true,
    goodWithDogs: true,
    goodWithCats: 'unknown',
    vaccinated: true,
    sterilized: true,
    specialNeeds: 'Needs a home with a garden',
    idealHome: 'A quiet home with someone who works from home. Pepper loves companionship and will be your shadow. Perfect for apartment living with regular walks.',
    rescueStory: 'Found abandoned near a busy road, Pepper was scared and confused. After three months of patience and love, she transformed into the sweetest companion.',
    status: 'available',
    featured: true,
    coverImage: '/images/animals/pepper-1.jpg',
    galleryImages: [
      '/images/animals/pepper-1.jpg',
      '/images/animals/pepper-2.jpg',
      '/images/animals/pepper-3.jpg'
    ],
    rescuedDate: '2025-09-15',
    cuddleLevel: 5,
    chaosLevel: 2,
    snackMotivation: 5,
    fosterNotes: 'Pepper sleeps at the foot of the bed and snores adorably. She has strong opinions about vacuum cleaners (negative) and walks in the rain (also negative).'
  },
  {
    id: '2',
    slug: 'mango',
    name: 'Mango',
    species: 'cat',
    sex: 'male',
    age: '1 year',
    size: 'small',
    location: 'Ernakulam',
    summary: 'Tiny criminal with enormous heart',
    personalityTags: [
      'Local branch manager of zoomies',
      'Professional sunbeam inspector',
      'Part-time acrobat',
      'Full-time troublemaker'
    ],
    energyLevel: 'very-high',
    goodWithChildren: true,
    goodWithDogs: false,
    goodWithCats: true,
    vaccinated: true,
    sterilized: true,
    idealHome: 'An active home where someone can play with Mango daily. He needs vertical space to climb and lots of toys. Would do well with another playful cat.',
    rescueStory: 'Mango was found as a tiny kitten stuck in a compound wall. He has grown into a confident, playful young cat who believes he owns the world.',
    status: 'available',
    featured: true,
    coverImage: '/images/animals/mango-1.jpg',
    galleryImages: [
      '/images/animals/mango-1.jpg',
      '/images/animals/mango-2.jpg'
    ],
    rescuedDate: '2026-01-10',
    cuddleLevel: 3,
    chaosLevel: 5,
    snackMotivation: 4,
    fosterNotes: 'Mango wakes up at 3 AM ready to play. He has never met a box he didn\'t want to sit in, regardless of size.'
  },
  {
    id: '3',
    slug: 'bruno',
    name: 'Bruno',
    species: 'dog',
    sex: 'male',
    age: '5 years',
    size: 'large',
    location: 'Kakkanad',
    summary: 'Gentle giant, professional nap coordinator',
    personalityTags: [
      'Senior sweetheart',
      'Champion sleeper',
      'Loves slow walks',
      'Will supervise everything you cook'
    ],
    energyLevel: 'low',
    goodWithChildren: true,
    goodWithDogs: true,
    goodWithCats: true,
    vaccinated: true,
    sterilized: true,
    specialNeeds: 'Mild arthritis, needs soft bedding and joint supplements',
    medicalNotes: 'On daily joint supplements. Vet check-ups every 6 months recommended.',
    idealHome: 'A calm home looking for a gentle companion. Bruno is perfect for someone who enjoys quiet evenings. He needs short, gentle walks and a soft place to rest.',
    rescueStory: 'Bruno was abandoned by his family when they moved. Despite this betrayal, he remains the sweetest, most forgiving soul. He just wants to be loved again.',
    status: 'available',
    featured: true,
    coverImage: '/images/animals/bruno-1.jpg',
    galleryImages: [
      '/images/animals/bruno-1.jpg',
      '/images/animals/bruno-2.jpg',
      '/images/animals/bruno-3.jpg'
    ],
    rescuedDate: '2025-11-20',
    cuddleLevel: 5,
    chaosLevel: 1,
    snackMotivation: 3,
    fosterNotes: 'Bruno\'s favorite activities include sleeping, eating, and sleeping some more. He greets you with the gentlest tail wag every single time you come home.'
  },
  {
    id: '4',
    slug: 'luna',
    name: 'Luna',
    species: 'cat',
    sex: 'female',
    age: '2 years',
    size: 'small',
    location: 'Fort Kochi',
    summary: 'Shy princess seeking patient humans',
    personalityTags: [
      'Treats solve all problems',
      'Prefers observation to participation',
      'Secret cuddle bug',
      'Window-watching expert'
    ],
    energyLevel: 'low',
    goodWithChildren: false,
    goodWithDogs: false,
    goodWithCats: true,
    vaccinated: true,
    sterilized: true,
    medicalNotes: 'Fully healthy, just needs time to build confidence',
    idealHome: 'A quiet home with no young children. Luna needs a patient adopter who will let her come to them. She thrives in calm, predictable environments.',
    rescueStory: 'Luna was living under a car, terrified of humans. Months of gentle care have helped her learn that people can be kind. She\'s still learning to trust, but making progress every day.',
    status: 'available',
    featured: false,
    coverImage: '/images/animals/luna-1.jpg',
    galleryImages: [
      '/images/animals/luna-1.jpg',
      '/images/animals/luna-2.jpg'
    ],
    rescuedDate: '2025-08-05',
    cuddleLevel: 2,
    chaosLevel: 1,
    snackMotivation: 5,
    fosterNotes: 'Luna has started seeking out chin scratches! She purrs when she thinks no one is listening. Needs slow introductions and a hiding spot.'
  },
  {
    id: '5',
    slug: 'cookie',
    name: 'Cookie',
    species: 'puppy',
    sex: 'female',
    age: '4 months',
    size: 'small',
    location: 'Kochi',
    summary: 'Tiny chaos agent, extremely good at being cute',
    personalityTags: [
      'Everything is a toy',
      'Naps between mischief sessions',
      'Professional slipper relocator',
      'Potty training in progress'
    ],
    energyLevel: 'very-high',
    goodWithChildren: true,
    goodWithDogs: true,
    goodWithCats: 'unknown',
    vaccinated: false, // Vaccination schedule in progress
    sterilized: false, // Too young, will be done at appropriate age
    medicalNotes: 'First vaccination completed. Second vaccination due next month.',
    idealHome: 'An active family ready for puppy energy and training commitment. Cookie needs patience, consistency, and lots of playtime. Perfect for someone wanting to raise a pup from scratch.',
    rescueStory: 'Cookie and her siblings were found in a cardboard box near a temple. She\'s the most outgoing of the litter and ready for her forever adventure.',
    status: 'available',
    featured: true,
    coverImage: '/images/animals/cookie-1.jpg',
    galleryImages: [
      '/images/animals/cookie-1.jpg',
      '/images/animals/cookie-2.jpg'
    ],
    rescuedDate: '2026-03-01',
    cuddleLevel: 4,
    chaosLevel: 5,
    snackMotivation: 5,
    fosterNotes: 'Cookie thinks 5 AM is the perfect time to start the day. She has successfully destroyed two pairs of slippers and remains unrepentant.'
  },
  {
    id: '6',
    slug: 'simba',
    name: 'Simba',
    species: 'cat',
    sex: 'male',
    age: '4 years',
    size: 'medium',
    location: 'Kochi',
    summary: 'Apartment-friendly gentleman with impeccable manners',
    personalityTags: [
      'Never knocked anything over',
      'Respects personal space',
      'Quiet conversationalist',
      'Perfect tenant'
    ],
    energyLevel: 'low',
    goodWithChildren: true,
    goodWithDogs: 'unknown',
    goodWithCats: true,
    vaccinated: true,
    sterilized: true,
    idealHome: 'Perfect for first-time cat owners or someone in an apartment. Simba is independent but affectionate. He\'s litter-trained, calm, and well-behaved.',
    rescueStory: 'Simba\'s owner passed away, and the family couldn\'t keep him. He\'s adjusting well to shelter life but clearly misses having a home of his own.',
    status: 'available',
    featured: false,
    coverImage: '/images/animals/simba-1.jpg',
    galleryImages: [
      '/images/animals/simba-1.jpg'
    ],
    rescuedDate: '2026-02-10',
    cuddleLevel: 4,
    chaosLevel: 1,
    snackMotivation: 3,
    fosterNotes: 'Simba is the easiest foster cat ever. He knows his routine, uses his litter box perfectly, and enjoys gentle petting sessions in the evening.'
  }
];

// Helper function to filter animals
export function getAvailableAnimals(): Animal[] {
  return mockAnimals.filter(animal => animal.status === 'available');
}

export function getFeaturedAnimals(): Animal[] {
  return mockAnimals.filter(animal => animal.featured && animal.status === 'available');
}

export function getAnimalBySlug(slug: string): Animal | undefined {
  return mockAnimals.find(animal => animal.slug === slug);
}
