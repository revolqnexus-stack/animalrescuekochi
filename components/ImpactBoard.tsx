'use client';

import { motion } from 'framer-motion';
import { Heart, Home, Syringe, Scissors, UtensilsCrossed, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';
import type { ImpactMetrics, RecentUpdate } from '@/types';

interface ImpactBoardProps {
  metrics: ImpactMetrics;
  recentUpdates: RecentUpdate[];
}

export default function ImpactBoard({ metrics, recentUpdates }: ImpactBoardProps) {
  const stats = [
    { icon: Users, label: 'Animals under care', value: metrics.animalsUnderCare, color: 'coral' },
    { icon: Home, label: 'Adoptions this year', value: metrics.adoptionsThisYear, color: 'grass' },
    { icon: Syringe, label: 'Vaccinations completed', value: metrics.vaccinationsCompleted, color: 'sky' },
    { icon: Scissors, label: 'Sterilizations supported', value: metrics.sterilizationsSupported, color: 'strawberry' },
    { icon: UtensilsCrossed, label: 'Meals funded this month', value: metrics.mealsFundedThisMonth, color: 'butter' },
    { icon: Heart, label: 'Animals needing foster', value: metrics.animalsNeedingFoster, color: 'biscuit' },
  ];

  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    coral: { bg: 'bg-coral/10', text: 'text-coral', border: 'border-coral' },
    grass: { bg: 'bg-grass/10', text: 'text-grass', border: 'border-grass' },
    sky: { bg: 'bg-sky/10', text: 'text-sky', border: 'border-sky' },
    strawberry: { bg: 'bg-strawberry/10', text: 'text-strawberry', border: 'border-strawberry' },
    butter: { bg: 'bg-butter/10', text: 'text-butter', border: 'border-butter' },
    biscuit: { bg: 'bg-biscuit/10', text: 'text-biscuit', border: 'border-biscuit' },
  };

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 paper-texture opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading title="Today at ARK" subtitle="Real-time impact from your support" accent="grass" />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-12">
          {stats.map((stat, index) => {
            const colors = colorClasses[stat.color];
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${colors.bg} rounded-3xl p-6 border-2 ${colors.border} shadow-soft hover:shadow-card transition-shadow`}
              >
                <div className={`w-12 h-12 rounded-full ${colors.bg} flex items-center justify-center mb-4 ${colors.border} border-2`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <div className={`text-4xl font-display font-bold ${colors.text} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-sm text-cocoa/70 font-medium">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Updates */}
        <div className="bg-milk rounded-3xl p-8 border-2 border-cocoa/10">
          <h3 className="font-display text-2xl font-bold text-cocoa mb-6 flex items-center gap-2">
            <span>📰</span> Recent Updates
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            {recentUpdates.map((update, index) => {
              const icons = {
                surgery: '🏥',
                foster: '🏠',
                vaccination: '💉',
                adoption: '💕',
                rescue: '🚨',
              };

              return (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl shadow-soft"
                >
                  <div className="text-2xl flex-shrink-0">{icons[update.type]}</div>
                  <div>
                    <p className="text-cocoa font-medium">{update.message}</p>
                    <p className="text-sm text-cocoa/60 mt-1">{update.timestamp}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-cocoa/50 italic">
            All statistics are editable placeholder data and should be replaced with real organizational metrics
          </p>
        </div>
      </div>
    </section>
  );
}
