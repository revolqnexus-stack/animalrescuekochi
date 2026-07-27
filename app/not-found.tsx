'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky/20 to-milk flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        {/* Cute illustration */}
        <div className="mb-8 relative inline-block">
          <div className="text-9xl mb-4 animate-wiggle">🐕</div>
          <div className="absolute -right-8 top-1/2 -translate-y-1/2">
            <div className="bg-white rounded-3xl p-4 shadow-card border-2 border-coral rotate-12 relative">
              <div className="absolute -top-2 left-8 w-4 h-4 bg-white border-t-2 border-l-2 border-coral rotate-45" />
              <p className="text-6xl font-display font-bold text-coral">404</p>
            </div>
          </div>
        </div>

        {/* Message */}
        <h1 className="font-display text-4xl md:text-6xl font-bold text-cocoa mb-4">
          We told him to fetch the page.
        </h1>
        <p className="text-xl text-cocoa/70 mb-8">
          He misunderstood.
        </p>

        <p className="text-cocoa/60 mb-8">
          The page you're looking for doesn't exist, or it may have been moved. 
          But don't worry – there are plenty of adorable animals waiting to meet you!
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all shadow-sticker hover:shadow-card"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>

          <Link
            href="/adopt"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-cocoa rounded-full font-medium hover:bg-cocoa/10 transition-all"
          >
            <span>Meet the Animals</span>
          </Link>
        </div>

        {/* Handwritten note */}
        <div className="mt-12">
          <p className="handwritten text-xl text-coral">
            (He's very sorry and would like to offer you
            <br />
            some puppy dog eyes as compensation)
          </p>
        </div>
      </div>
    </div>
  );
}
