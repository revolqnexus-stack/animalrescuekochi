import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';
import { FileText, DollarSign, Shield, Users } from 'lucide-react';

export default function TransparencyPage() {
  // PLACEHOLDER: Replace with actual organizational documents
  const documents = [
    {
      title: 'Registration Certificate',
      type: 'Legal',
      year: 'PLACEHOLDER',
      icon: Shield,
      description: 'Official registration with relevant authorities',
    },
    {
      title: 'Annual Report 2025',
      type: 'Report',
      year: '2025',
      icon: FileText,
      description: 'Complete overview of rescue activities and impact',
    },
    {
      title: 'Financial Statement 2025',
      type: 'Financial',
      year: '2025',
      icon: DollarSign,
      description: 'Detailed breakdown of donations received and expenses',
    },
    {
      title: 'Adoption Policy',
      type: 'Policy',
      year: '2026',
      icon: Users,
      description: 'Our process and requirements for responsible adoption',
    },
  ];

  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
              Kind Hearts. Clear Records.
            </h1>
            <p className="text-xl text-cocoa/70 max-w-2xl mx-auto">
              Your trust matters. Here's complete transparency on our work, finances, and policies.
            </p>
          </div>

          {/* Key Principles */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-3xl p-6 shadow-soft text-center">
              <div className="w-16 h-16 bg-coral/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-coral" />
              </div>
              <h3 className="font-display text-xl font-bold text-cocoa mb-2">
                Registered & Legal
              </h3>
              <p className="text-cocoa/70 text-sm">
                Officially registered animal welfare organization operating in compliance with all regulations
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-soft text-center">
              <div className="w-16 h-16 bg-grass/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-grass" />
              </div>
              <h3 className="font-display text-xl font-bold text-cocoa mb-2">
                Financial Clarity
              </h3>
              <p className="text-cocoa/70 text-sm">
                Every rupee is accounted for. Annual financial reports available for public review
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-soft text-center">
              <div className="w-16 h-16 bg-sky/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-sky" />
              </div>
              <h3 className="font-display text-xl font-bold text-cocoa mb-2">
                Open Reporting
              </h3>
              <p className="text-cocoa/70 text-sm">
                Regular updates on rescues, adoptions, medical cases, and organizational activities
              </p>
            </div>
          </div>

          {/* Registration Info */}
          <div className="bg-white rounded-3xl p-8 shadow-card mb-12">
            <h2 className="font-display text-2xl font-bold text-cocoa mb-6">
              Organization Details
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-cocoa/60 mb-1">Registered Name</p>
                <p className="font-medium text-cocoa">Animal Rescue Kochi</p>
              </div>
              <div>
                <p className="text-sm text-cocoa/60 mb-1">Registration Number</p>
                <p className="font-medium text-cocoa font-mono">PLACEHOLDER-REG-NUMBER</p>
              </div>
              <div>
                <p className="text-sm text-cocoa/60 mb-1">Established</p>
                <p className="font-medium text-cocoa">PLACEHOLDER-YEAR</p>
              </div>
              <div>
                <p className="text-sm text-cocoa/60 mb-1">Operating Area</p>
                <p className="font-medium text-cocoa">Kochi, Kerala, India</p>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div>
            <h2 className="font-display text-3xl font-bold text-cocoa mb-8 text-center">
              Public Documents
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {documents.map((doc, index) => {
                const Icon = doc.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-coral" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-display text-lg font-bold text-cocoa">
                            {doc.title}
                          </h3>
                          <span className="text-xs text-cocoa/60 bg-biscuit/30 px-2 py-1 rounded-full">
                            {doc.year}
                          </span>
                        </div>
                        <p className="text-sm text-cocoa/70 mb-4">
                          {doc.description}
                        </p>
                        <button className="text-sm text-coral font-medium hover:underline">
                          Download PDF →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How Donations Are Used */}
          <div className="mt-12 bg-gradient-to-br from-coral/10 to-strawberry/10 rounded-3xl p-8 border-2 border-coral/20">
            <h2 className="font-display text-2xl font-bold text-cocoa mb-6 text-center">
              How Your Donations Are Used
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-display font-bold text-coral mb-2">
                  ~XX%
                </div>
                <p className="text-sm text-cocoa/70">
                  Medical treatment, vaccinations, and sterilization
                </p>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-grass mb-2">
                  ~XX%
                </div>
                <p className="text-sm text-cocoa/70">
                  Food, shelter, and daily care for animals
                </p>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-sky mb-2">
                  ~XX%
                </div>
                <p className="text-sm text-cocoa/70">
                  Rescue operations, transport, and awareness
                </p>
              </div>
            </div>
            <p className="text-sm text-cocoa/60 text-center mt-6">
              Actual allocation varies based on each rescue's specific medical and care requirements
            </p>
          </div>

          {/* Contact for More Info */}
          <div className="mt-12 text-center">
            <p className="text-cocoa/70 mb-4">
              Questions about our operations or financial transparency?
            </p>
            <a
              href="mailto:rescue@animalrescuekochi.org"
              className="inline-block px-8 py-3 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all shadow-sticker"
            >
              Contact Us
            </a>
          </div>

          {/* Disclaimer */}
          <div className="mt-12 p-6 bg-butter/20 rounded-2xl border-2 border-butter/30">
            <p className="text-sm text-cocoa/70 text-center">
              ⚠️ <strong>Important:</strong> All documents and statistics on this page are placeholders. 
              Replace with actual registration details, annual reports, financial statements, and verified 
              organizational information before making this page public.
            </p>
          </div>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
