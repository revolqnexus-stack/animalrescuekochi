import FloatingNavbar from '@/components/FloatingNavbar';
import PuppySequenceHero from '@/components/PuppySequenceHero';
import UrgentRescueStrip from '@/components/UrgentRescueStrip';
import AdoptionSection from '@/components/AdoptionSection';
import ImpactBoard from '@/components/ImpactBoard';
import StorybookFooter from '@/components/StorybookFooter';
import { getFeaturedAnimals } from '@/data/mockAnimals';
import { mockImpactMetrics, mockRecentUpdates } from '@/data/mockData';

export default function Home() {
  const featuredAnimals = getFeaturedAnimals();

  return (
    <main className="min-h-screen">
      <FloatingNavbar />

      {/* Hero with Puppy Animation */}
      <PuppySequenceHero />

      {/* Urgent Rescue Strip */}
      <UrgentRescueStrip />

      {/* Currently Looking for Humans - Adoption Section */}
      <AdoptionSection animals={featuredAnimals} />

      {/* Live Impact Board */}
      <ImpactBoard metrics={mockImpactMetrics} recentUpdates={mockRecentUpdates} />

      {/* Footer */}
      <StorybookFooter />
    </main>
  );
}
