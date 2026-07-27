'use client';

import { Phone, MessageCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function UrgentRescueStrip() {
  // PLACEHOLDER: Replace with actual verified contact numbers
  const emergencyPhone = '+91-XXXX-XXXXXX';
  const whatsappNumber = '+91-XXXX-XXXXXX';

  return (
    <section className="bg-rescue/10 border-y-4 border-rescue/20 py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          {/* Icon */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex-shrink-0"
          >
            <div className="w-16 h-16 bg-rescue rounded-full flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-rescue mb-2">
              Found an injured or distressed animal?
            </h2>
            <p className="text-cocoa/80 text-sm md:text-base">
              Every rescue counts. Contact us immediately or submit a report with location and photos.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href={`tel:${emergencyPhone}`}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-rescue text-white rounded-full font-medium hover:bg-rescue/90 transition-all shadow-sticker hover:shadow-card"
            >
              <Phone className="w-5 h-5" />
              <span>Call Rescue</span>
            </a>

            <a
              href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-grass text-white rounded-full font-medium hover:bg-grass/90 transition-all shadow-sticker hover:shadow-card"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/report-an-animal"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-rescue border-2 border-rescue rounded-full font-medium hover:bg-rescue/10 transition-all"
            >
              Submit Report
            </Link>
          </div>
        </div>

        {/* Important Note */}
        <div className="mt-6 p-4 bg-white/60 rounded-2xl">
          <p className="text-sm text-cocoa/70 text-center md:text-left">
            <strong className="text-cocoa">Important:</strong> Submitting a report does not guarantee immediate pickup. 
            Please provide clear photos, exact location, and detailed condition information to help our rescue team 
            prioritize and respond effectively. In case of immediate danger to human safety, contact local authorities.
          </p>
        </div>
      </div>
    </section>
  );
}
