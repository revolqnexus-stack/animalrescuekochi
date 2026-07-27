import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function AdoptPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
            Find Your New Best Friend
          </h1>
          <p className="text-xl text-cocoa/70">
            Full adoption listing page with filters, search, and animal grid coming soon.
          </p>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
