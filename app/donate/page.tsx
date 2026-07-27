import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
            Turn Kindness Into Something Real
          </h1>
          <p className="text-xl text-cocoa/70 mb-12">
            Your support provides emergency treatment, vaccinations, food, and second chances.
          </p>

          <div className="bg-white rounded-3xl p-8 shadow-card">
            <p className="text-cocoa">
              Donation interface with one-time/monthly options, suggested amounts, UPI/payment gateway integration, 
              and transparency information coming soon.
            </p>
          </div>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
