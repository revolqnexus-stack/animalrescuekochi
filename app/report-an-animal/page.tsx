import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function ReportAnimalPage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="font-display text-5xl font-bold text-rescue mb-6 text-center">
            Report an Animal in Distress
          </h1>
          <p className="text-xl text-cocoa/70 mb-12 text-center max-w-2xl mx-auto">
            Help us respond quickly by providing accurate information. This form is optimized for mobile reporting.
          </p>

          <div className="bg-white rounded-3xl p-8 shadow-card">
            <p className="text-cocoa">
              Mobile-optimized rescue reporting form with fields for location, condition, photos, and emergency details coming soon.
            </p>
          </div>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
