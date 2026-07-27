'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, Phone } from 'lucide-react';

export default function FloatingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '/adopt', label: 'Adopt' },
    { href: '/rescue-stories', label: 'Rescue Stories' },
    { href: '/how-to-help', label: 'How to Help' },
    { href: '/about', label: 'About ARK' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          isScrolled ? 'w-[95%] max-w-6xl' : 'w-[90%] max-w-5xl'
        }`}
      >
        <div
          className={`bg-white/95 backdrop-blur-md rounded-full shadow-soft border border-cocoa/10 transition-all duration-300 ${
            isScrolled ? 'py-3 px-6' : 'py-4 px-8'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Heart
                  className="w-8 h-8 text-coral fill-coral transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />
                <motion.div
                  className="absolute -right-1 -top-1 w-3 h-3 bg-butter rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="font-display font-bold text-xl text-cocoa hidden sm:block">
                ARK
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cocoa hover:text-coral font-medium transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-coral transition-all group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {/* Emergency Report - Desktop */}
              <Link
                href="/report-an-animal"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-rescue/10 text-rescue rounded-full hover:bg-rescue hover:text-white transition-all font-medium text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Report Animal</span>
              </Link>

              {/* Donate Button */}
              <Link
                href="/donate"
                className="hidden sm:flex items-center gap-2 px-6 py-2 bg-coral text-white rounded-full hover:bg-coral/90 transition-all font-medium shadow-sticker hover:shadow-card hover:scale-105"
              >
                <Heart className="w-4 h-4" />
                <span>Donate</span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-cocoa hover:text-coral transition-colors"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-cocoa/20 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-96 bg-milk z-50 lg:hidden overflow-y-auto paper-texture"
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-6 border-b border-cocoa/10">
                <div className="flex items-center gap-2">
                  <Heart className="w-8 h-8 text-coral fill-coral" />
                  <span className="font-display font-bold text-xl text-cocoa">
                    Animal Rescue Kochi
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-cocoa hover:text-coral transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col p-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-lg font-medium text-cocoa hover:bg-coral/10 hover:text-coral rounded-2xl transition-all"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Emergency Report - Mobile */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="pt-4"
                >
                  <Link
                    href="/report-an-animal"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 bg-rescue/10 text-rescue rounded-2xl hover:bg-rescue hover:text-white transition-all font-medium"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Report an Animal in Distress</span>
                  </Link>
                </motion.div>

                {/* Donate Button - Mobile */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navLinks.length + 1) * 0.05 }}
                >
                  <Link
                    href="/donate"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-3 px-6 py-4 bg-coral text-white rounded-2xl hover:bg-coral/90 transition-all font-medium shadow-sticker mt-2"
                  >
                    <Heart className="w-5 h-5" />
                    <span>Donate</span>
                  </Link>
                </motion.div>
              </div>

              {/* Mobile Menu Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-cocoa/10">
                <p className="text-sm text-cocoa/60 text-center">
                  Every rescued animal deserves
                  <br />a main-character ending
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
