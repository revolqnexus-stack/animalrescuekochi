import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function RescueStoriesPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
            Small Paws. Very Big Stories.
          </h1>
          <p className="text-xl text-cocoa/70">
            Transformation journeys, before-and-after stories, and happy endings coming soon.
          </p>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
