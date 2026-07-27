'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AnimalCard from './AnimalCard';
import SectionHeading from './SectionHeading';
import type { Animal } from '@/types';

interface AdoptionSectionProps {
  animals: Animal[];
}

type FilterType = 'all' | 'dogs' | 'cats' | 'puppies-kittens' | 'apartment-friendly' | 'good-with-children' | 'calm' | 'senior';

export default function AdoptionSection({ animals }: AdoptionSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'All animals' },
    { id: 'dogs', label: 'Dogs' },
    { id: 'cats', label: 'Cats' },
    { id: 'puppies-kittens', label: 'Puppies & Kittens' },
    { id: 'apartment-friendly', label: 'Apartment-friendly' },
    { id: 'good-with-children', label: 'Good with children' },
    { id: 'calm', label: 'Calm companions' },
    { id: 'senior', label: 'Senior sweethears' },
  ];

  const filteredAnimals = animals.filter((animal) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'dogs') return animal.species === 'dog';
    if (activeFilter === 'cats') return animal.species === 'cat';
    if (activeFilter === 'puppies-kittens') return animal.species === 'puppy' || animal.species === 'kitten';
    if (activeFilter === 'apartment-friendly') return animal.size === 'small' || animal.size === 'medium';
    if (activeFilter === 'good-with-children') return animal.goodWithChildren === true;
    if (activeFilter === 'calm') return animal.energyLevel === 'low' || animal.energyLevel === 'moderate';
    if (activeFilter === 'senior') return animal.age.includes('year') && parseInt(animal.age) >= 5;
    return true;
  });

  return (
    <section className="py-16 md:py-24 bg-milk relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-20">🐾</div>
      <div className="absolute bottom-20 right-20 text-6xl opacity-20">💕</div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading
          title="Currently looking for humans"
          subtitle="They have names, habits, favourite snacks and extremely strong opinions about vacuum cleaners."
          accent="coral"
          handwrittenNote="so cute!"
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-coral text-white shadow-sticker scale-105'
                  : 'bg-white text-cocoa hover:bg-coral/10 hover:text-coral'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Animal Grid */}
        {filteredAnimals.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
              {filteredAnimals.slice(0, 6).map((animal) => (
                <AnimalCard key={animal.id} animal={animal} featured={animal.featured} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Link
                href="/adopt"
                className="inline-flex items-center gap-2 px-8 py-4 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all shadow-sticker hover:shadow-card group"
              >
                <span>See all animals</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🤔</div>
            <p className="text-xl text-cocoa/70">
              No animals matched those filters. They may all be busy being adorable.
            </p>
            <button
              onClick={() => setActiveFilter('all')}
              className="mt-6 px-6 py-3 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all"
            >
              Show all animals
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
