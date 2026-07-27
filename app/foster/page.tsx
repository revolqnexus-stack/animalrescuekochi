import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function FosterPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
            Foster a Life in Transition
          </h1>
          <p className="text-xl text-cocoa/70">
            Foster program information, requirements, FAQs, and application form coming soon.
          </p>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
