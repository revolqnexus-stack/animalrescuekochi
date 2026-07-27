import Link from 'next/link';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function StorybookFooter() {
  const currentYear = new Date().getFullYear();

  // PLACEHOLDER: All contact information must be verified
  const contact = {
    email: 'rescue@animalrescuekochi.org',
    phone: '+91-XXXX-XXXXXX',
    address: 'Kochi, Kerala, India',
    instagram: 'https://instagram.com/animalrescuekochi',
    facebook: 'https://facebook.com/animalrescuekochi',
  };

  const footerSections = {
    adopt: [
      { label: 'Browse Animals', href: '/adopt' },
      { label: 'Adoption Process', href: '/adopt/process' },
      { label: 'Adoption Policy', href: '/adoption-policy' },
    ],
    help: [
      { label: 'Foster', href: '/foster' },
      { label: 'Volunteer', href: '/volunteer' },
      { label: 'Donate', href: '/donate' },
      { label: 'Fundraise', href: '/how-to-help#fundraise' },
    ],
    learn: [
      { label: 'Rescue Stories', href: '/rescue-stories' },
      { label: 'Resources', href: '/resources' },
      { label: 'About ARK', href: '/about' },
      { label: 'Transparency', href: '/transparency' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Contact Us', href: '/contact' },
    ],
  };

  return (
    <footer className="bg-gradient-to-b from-milk to-biscuit/30 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative grass illustration */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-grass/20 rounded-t-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-10 h-10 text-coral fill-coral" />
              <div>
                <h3 className="font-display font-bold text-2xl text-cocoa">Animal Rescue Kochi</h3>
                <p className="text-sm text-cocoa/60">ARK</p>
              </div>
            </div>

            <p className="text-cocoa/70 mb-6 leading-relaxed">
              Rescuing, rehabilitating, and rehoming abandoned, injured, and vulnerable animals in Kochi. 
              Every rescued animal deserves a main-character ending.
            </p>

            {/* Emergency Contact */}
            <div className="bg-rescue/10 border-2 border-rescue/20 rounded-2xl p-4 mb-6">
              <p className="text-sm font-bold text-rescue mb-2">Emergency Rescue Hotline</p>
              <a
                href={`tel:${contact.phone}`}
                className="text-lg font-display font-bold text-rescue hover:underline"
              >
                {contact.phone}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-coral hover:bg-coral hover:text-white transition-all shadow-soft"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-coral hover:bg-coral hover:text-white transition-all shadow-soft"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Sections */}
          <div>
            <h4 className="font-display font-bold text-cocoa mb-4">Adopt</h4>
            <ul className="space-y-2">
              {footerSections.adopt.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cocoa/70 hover:text-coral transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-cocoa mb-4">Help</h4>
            <ul className="space-y-2">
              {footerSections.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cocoa/70 hover:text-coral transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-cocoa mb-4">Learn</h4>
            <ul className="space-y-2 mb-6">
              {footerSections.learn.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cocoa/70 hover:text-coral transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-display font-bold text-cocoa mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerSections.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cocoa/70 hover:text-coral transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-cocoa/10 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Mail className="w-5 h-5 text-coral" />
              <a href={`mailto:${contact.email}`} className="text-cocoa/70 hover:text-coral transition-colors">
                {contact.email}
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <Phone className="w-5 h-5 text-coral" />
              <a href={`tel:${contact.phone}`} className="text-cocoa/70 hover:text-coral transition-colors">
                {contact.phone}
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3">
              <MapPin className="w-5 h-5 text-coral" />
              <span className="text-cocoa/70">{contact.address}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cocoa/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cocoa/60">
            © {currentYear} Animal Rescue Kochi. All rights reserved.
          </p>

          <p className="text-sm text-cocoa/60">
            Registration: <span className="font-mono">PLACEHOLDER-REG-NUMBER</span>
          </p>
        </div>

        {/* Cute closing element */}
        <div className="mt-12 text-center">
          <div className="inline-block relative">
            <div className="text-4xl mb-2">🐕</div>
            <p className="handwritten text-coral">
              You reached the end.
              <br />
              He was waiting.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
