import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function VolunteerPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
            Join Our Pack
          </h1>
          <p className="text-xl text-cocoa/70">
            Volunteer opportunities, roles, time commitments, and application details coming soon.
          </p>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
