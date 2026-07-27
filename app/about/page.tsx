import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
            Our Story
          </h1>
          <p className="text-xl text-cocoa/70 mb-12">
            Organization history, mission, values, team, and impact timeline coming soon.
          </p>

          <div className="bg-white rounded-3xl p-8 shadow-card text-left">
            <h2 className="font-display text-2xl font-bold text-cocoa mb-4">About Animal Rescue Kochi</h2>
            <p className="text-cocoa/80 mb-4">
              PLACEHOLDER: Add actual organizational history, founding story, mission statement, and values.
            </p>
            <p className="text-cocoa/80">
              This page should include team members, key achievements, veterinary partners, and future goals.
            </p>
          </div>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
