'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Animal } from '@/types';

interface AnimalCardProps {
  animal: Animal;
  featured?: boolean;
}

const accentColors = [
  'border-coral',
  'border-strawberry',
  'border-butter',
  'border-sky',
  'border-grass',
  'border-biscuit',
];

export default function AnimalCard({ animal, featured = false }: AnimalCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Assign a consistent accent color based on animal ID
  const accentColor = accentColors[parseInt(animal.id) % accentColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group relative ${featured ? 'md:col-span-2 md:row-span-2' : ''}`}
    >
      <Link href={`/adopt/${animal.slug}`} className="block">
        <div className={`bg-white rounded-3xl overflow-hidden border-4 ${accentColor} shadow-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
          {/* Image Container */}
          <div className={`relative ${featured ? 'h-80 md:h-[500px]' : 'h-64 md:h-80'} overflow-hidden bg-biscuit/20`}>
            {!imageError ? (
              <Image
                src={animal.coverImage}
                alt={animal.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">
                {animal.species === 'dog' || animal.species === 'puppy' ? '🐕' : '🐱'}
              </div>
            )}

            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              {animal.status === 'available' ? (
                <div className="px-3 py-1 bg-grass text-white rounded-full text-sm font-medium flex items-center gap-1 shadow-sticker">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Available</span>
                </div>
              ) : animal.status === 'pending' ? (
                <div className="px-3 py-1 bg-butter text-cocoa rounded-full text-sm font-medium flex items-center gap-1 shadow-sticker">
                  <AlertCircle className="w-4 h-4" />
                  <span>Pending</span>
                </div>
              ) : null}
            </div>

            {/* Quick Info Badges */}
            <div className="absolute top-4 right-4 flex gap-2">
              {animal.vaccinated && (
                <div
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sticker"
                  title="Vaccinated"
                >
                  💉
                </div>
              )}
              {animal.sterilized && (
                <div
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sticker"
                  title="Sterilized"
                >
                  ✓
                </div>
              )}
            </div>

            {/* Personality Note - Shows on hover */}
            {animal.personalityTags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-4 left-4 right-4"
              >
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-sticker">
                  <p className="handwritten text-sm text-coral">
                    {animal.personalityTags[0]}
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className={`p-6 ${featured ? 'md:p-8' : ''}`}>
            {/* Name and Basic Info */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className={`font-display font-bold text-cocoa mb-1 ${featured ? 'text-3xl' : 'text-2xl'}`}>
                  {animal.name}
                </h3>
                <p className="text-cocoa/60 text-sm">
                  {animal.age} • {animal.sex === 'male' ? 'Male' : 'Female'} • {animal.species}
                </p>
              </div>
              <Heart className={`${featured ? 'w-7 h-7' : 'w-6 h-6'} text-coral group-hover:fill-coral transition-all`} />
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-cocoa/60 text-sm mb-4">
              <MapPin className="w-4 h-4" />
              <span>{animal.location}</span>
            </div>

            {/* Summary */}
            <p className={`text-cocoa/80 mb-4 ${featured ? 'text-lg' : ''}`}>
              {animal.summary}
            </p>

            {/* Key Traits */}
            <div className="flex flex-wrap gap-2 mb-4">
              <div className="px-3 py-1 bg-sky/20 text-sky-800 rounded-full text-xs font-medium">
                {animal.energyLevel === 'low' ? '🛋️ Calm' : animal.energyLevel === 'moderate' ? '🚶 Moderate' : animal.energyLevel === 'high' ? '⚡ Active' : '🚀 Very Active'}
              </div>
              {animal.goodWithChildren && (
                <div className="px-3 py-1 bg-strawberry/20 text-strawberry-800 rounded-full text-xs font-medium">
                  👶 Good with kids
                </div>
              )}
              {animal.goodWithDogs && (
                <div className="px-3 py-1 bg-grass/20 text-grass-800 rounded-full text-xs font-medium">
                  🐕 Dog-friendly
                </div>
              )}
              {animal.goodWithCats && (
                <div className="px-3 py-1 bg-butter/20 text-yellow-800 rounded-full text-xs font-medium">
                  🐱 Cat-friendly
                </div>
              )}
            </div>

            {/* CTA Button */}
            <motion.div
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-6 py-3 bg-coral text-white rounded-full font-medium text-center group-hover:bg-coral/90 transition-colors">
                Meet {animal.name}
              </div>
            </motion.div>
          </div>
        </div>
      </Link>

      {/* Decorative sticker */}
      {featured && (
        <div className="absolute -top-3 -right-3 rotate-12">
          <div className="w-16 h-16 bg-butter rounded-full flex items-center justify-center shadow-sticker text-2xl">
            ⭐
          </div>
        </div>
      )}
    </motion.div>
  );
}
