import FloatingNavbar from '@/components/FloatingNavbar';
import StorybookFooter from '@/components/StorybookFooter';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  // PLACEHOLDER: Replace with actual verified contact information
  const contactInfo = {
    email: 'rescue@animalrescuekochi.org',
    phone: '+91-XXXX-XXXXXX',
    whatsapp: '+91-XXXX-XXXXXX',
    address: 'Kochi, Kerala, India',
    instagram: 'https://instagram.com/animalrescuekochi',
    facebook: 'https://facebook.com/animalrescuekochi',
  };

  return (
    <main className="min-h-screen bg-milk">
      <FloatingNavbar />

      <div className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-display text-5xl font-bold text-cocoa mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-cocoa/70">
              We're here to help. Reach out for rescues, adoptions, or any questions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Emergency Contact */}
            <div className="bg-rescue/10 border-2 border-rescue/20 rounded-3xl p-6">
              <div className="w-12 h-12 bg-rescue rounded-full flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-rescue mb-2">
                Emergency Rescue
              </h3>
              <p className="text-cocoa/70 text-sm mb-4">
                For injured or distressed animals needing immediate help
              </p>
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-rescue font-bold hover:underline block text-lg"
              >
                {contactInfo.phone}
              </a>
            </div>

            {/* WhatsApp */}
            <div className="bg-grass/10 border-2 border-grass/20 rounded-3xl p-6">
              <div className="w-12 h-12 bg-grass rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-grass mb-2">
                WhatsApp
              </h3>
              <p className="text-cocoa/70 text-sm mb-4">
                Quick response for rescue reports and inquiries
              </p>
              <a
                href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-grass font-bold hover:underline block text-lg"
              >
                {contactInfo.whatsapp}
              </a>
            </div>

            {/* Email */}
            <div className="bg-coral/10 border-2 border-coral/20 rounded-3xl p-6">
              <div className="w-12 h-12 bg-coral rounded-full flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-coral mb-2">
                Email
              </h3>
              <p className="text-cocoa/70 text-sm mb-4">
                For general inquiries, partnerships, and information
              </p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-coral font-bold hover:underline block text-lg break-all"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Location */}
            <div className="bg-sky/10 border-2 border-sky/20 rounded-3xl p-6">
              <div className="w-12 h-12 bg-sky rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-sky-800 mb-2">
                Location
              </h3>
              <p className="text-cocoa/70 text-sm mb-4">
                We operate across Kochi and surrounding areas
              </p>
              <p className="text-cocoa font-medium">
                {contactInfo.address}
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-white rounded-3xl p-8 shadow-card text-center">
            <h3 className="font-display text-2xl font-bold text-cocoa mb-4">
              Follow Our Journey
            </h3>
            <p className="text-cocoa/70 mb-6">
              See daily rescue updates, adoption stories, and how you can help
            </p>
            <div className="flex justify-center gap-4">
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all shadow-sticker"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href={contactInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-sky text-white rounded-full font-medium hover:bg-sky/90 transition-all shadow-sticker"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-cocoa/50 italic">
              ⚠️ All contact information above is placeholder data and must be replaced with verified details before launch
            </p>
          </div>
        </div>
      </div>

      <StorybookFooter />
    </main>
  );
}
