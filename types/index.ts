// Animal Rescue Kochi - Type Definitions
// All data types for the website

export type AnimalSpecies = 'dog' | 'cat' | 'puppy' | 'kitten';
export type AnimalSex = 'male' | 'female';
export type AnimalSize = 'small' | 'medium' | 'large';
export type EnergyLevel = 'low' | 'moderate' | 'high' | 'very-high';
export type AdoptionStatus = 'available' | 'pending' | 'adopted' | 'in-treatment' | 'fostered';

export interface Animal {
  id: string;
  slug: string;
  name: string;
  species: AnimalSpecies;
  sex: AnimalSex;
  age: string; // e.g., "2 years", "6 months"
  size?: AnimalSize;
  location: string;
  summary: string; // Short one-liner
  personalityTags: string[]; // e.g., ["Professional sock thief", "Loves belly rubs"]
  energyLevel: EnergyLevel;
  goodWithChildren: boolean | 'unknown';
  goodWithDogs: boolean | 'unknown';
  goodWithCats: boolean | 'unknown';
  vaccinated: boolean;
  sterilized: boolean;
  specialNeeds?: string;
  medicalNotes?: string;
  idealHome: string;
  rescueStory?: string;
  status: AdoptionStatus;
  featured: boolean;
  coverImage: string;
  galleryImages: string[];
  adoptionFormUrl?: string;
  rescuedDate?: string;
  // Playful ratings
  cuddleLevel?: number; // 1-5
  chaosLevel?: number; // 1-5
  snackMotivation?: number; // 1-5
  fosterNotes?: string;
}

export interface RescueStory {
  id: string;
  slug: string;
  animalName: string;
  title: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  rescueDate: string;
  adoptionDate?: string;
  story: string; // Full story content
  currentStatus: string;
  featured: boolean;
}

export interface ImpactMetrics {
  animalsUnderCare: number;
  adoptionsThisYear: number;
  vaccinationsCompleted: number;
  sterilizationsSupported: number;
  mealsFundedThisMonth: number;
  animalsNeedingFoster: number;
}

export interface RecentUpdate {
  id: string;
  message: string;
  timestamp: string;
  type: 'surgery' | 'foster' | 'vaccination' | 'adoption' | 'rescue';
}

export interface MedicalCase {
  id: string;
  animalName: string;
  condition: string;
  treatmentNeeded: string;
  estimatedCost: number;
  amountRaised: number;
  status: 'active' | 'completed' | 'urgent';
  image: string;
  story: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface VolunteerRole {
  id: string;
  title: string;
  description: string;
  commitment: string;
  icon: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'care' | 'adoption' | 'emergency' | 'education';
  content: string;
  icon: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'adoption' | 'fostering' | 'volunteering' | 'donation' | 'general';
}

export interface Document {
  id: string;
  title: string;
  type: 'registration' | 'annual-report' | 'financial' | 'policy';
  year?: number;
  url: string;
}

export interface HappyEnding {
  id: string;
  animalName: string;
  image: string;
  caption: string;
  adoptionDate: string;
}

export interface AnimalReport {
  reporterName: string;
  phoneNumber: string;
  whatsappNumber?: string;
  location: string;
  googleMapsLink?: string;
  animalType: string;
  condition: string;
  immediateDanger: boolean;
  photos: File[];
  description: string;
  canContain: boolean;
  needsTransport: boolean;
  consent: boolean;
}
