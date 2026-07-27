'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

interface HeroScene {
  frameRange: [number, number]; // Which frames this scene uses
  text: string;
}

export default function PuppySequenceHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameCountRef = useRef(60); // Total frames in sequence
  const requestIdRef = useRef<number | undefined>(undefined);

  // Scenes with corresponding text
  const scenes: HeroScene[] = [
    { frameRange: [0, 15], text: "Somebody's best friend is waiting." },
    { frameRange: [16, 35], text: "They may not know your name yet…" },
    { frameRange: [36, 50], text: "…but they already have so much love to give." },
    { frameRange: [51, 60], text: "Meet the animals waiting for their next chapter." },
  ];

  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  useEffect(() => {
    // Preload images
    const frameCount = frameCountRef.current;
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNumber = String(i + 1).padStart(3, '0');
      // PLACEHOLDER: Images should be placed in /public/images/puppy-sequence/
      // frame-001.webp, frame-002.webp, etc.
      img.src = `/images/puppy-sequence/frame-${frameNumber}.webp`;

      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImagesLoaded(true);
        }
      };

      // Fallback: if images don't exist, we'll use a placeholder
      img.onerror = () => {
        // Use a solid color placeholder
        loadedCount++;
        if (loadedCount === frameCount) {
          setImagesLoaded(true);
        }
      };

      images.push(img);
    }

    imagesRef.current = images;

    return () => {
      // Cleanup
      if (requestIdRef.current) {
        cancelAnimationFrame(requestIdRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!imagesLoaded || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size with retina support
    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Animation logic
    const render = () => {
      const scrollTop = window.scrollY;
      const maxScroll = container.offsetHeight - window.innerHeight;
      const scrollFraction = Math.min(scrollTop / maxScroll, 1);

      // Calculate which frame to show
      const frameIndex = Math.min(
        Math.floor(scrollFraction * (frameCountRef.current - 1)),
        frameCountRef.current - 1
      );

      // Determine current scene
      for (let i = 0; i < scenes.length; i++) {
        const [start, end] = scenes[i].frameRange;
        if (frameIndex >= start && frameIndex <= end) {
          setCurrentScene(i);
          break;
        }
      }

      // Draw the frame
      const img = imagesRef.current[frameIndex];
      if (img && img.complete) {
        const canvasWidth = canvas.width / (window.devicePixelRatio || 1);
        const canvasHeight = canvas.height / (window.devicePixelRatio || 1);

        // Clear canvas
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        // Calculate dimensions to maintain aspect ratio (object-contain behavior)
        const imgAspect = img.width / img.height;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, drawX, drawY;

        if (imgAspect > canvasAspect) {
          // Image is wider than canvas
          drawWidth = canvasWidth;
          drawHeight = canvasWidth / imgAspect;
          drawX = 0;
          drawY = (canvasHeight - drawHeight) / 2;
        } else {
          // Image is taller than canvas
          drawHeight = canvasHeight;
          drawWidth = canvasHeight * imgAspect;
          drawX = (canvasWidth - drawWidth) / 2;
          drawY = 0;
        }

        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      }

      requestIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      if (requestIdRef.current) {
        cancelAnimationFrame(requestIdRef.current);
      }
    };
  }, [imagesLoaded, scenes, prefersReducedMotion]);

  // Loading state
  if (!imagesLoaded) {
    return (
      <div className="relative min-h-[200vh] bg-gradient-to-b from-sky/20 to-milk">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="text-center">
            <motion.div
              className="w-16 h-16 mx-auto mb-4"
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            >
              <div className="text-6xl">🐕</div>
            </motion.div>
            <p className="text-cocoa font-medium">Loading adorableness...</p>
          </div>
        </div>
      </div>
    );
  }

  // Reduced motion fallback
  if (prefersReducedMotion) {
    return (
      <div className="relative min-h-screen bg-gradient-to-b from-sky/20 to-milk flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-cocoa mb-6">
            Somebody's best friend is waiting.
          </h1>
          <p className="text-xl text-cocoa/80 mb-8 max-w-2xl mx-auto">
            Meet the animals waiting for their next chapter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/adopt"
              className="px-8 py-4 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all shadow-sticker hover:shadow-card inline-block"
            >
              Meet the animals
            </Link>
            <Link
              href="/report-an-animal"
              className="px-8 py-4 bg-white text-coral border-2 border-coral rounded-full font-medium hover:bg-coral/10 transition-all inline-block"
            >
              Help a rescue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative min-h-[220vh] bg-gradient-to-b from-sky/20 to-milk">
      {/* Sticky canvas container */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Canvas for puppy animation */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />

        {/* Text overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="max-w-4xl mx-auto px-6 text-center">
            {scenes.map((scene, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: currentScene === index ? 1 : 0,
                  y: currentScene === index ? 0 : 20,
                }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cocoa mb-8 drop-shadow-lg">
                  {scene.text}
                </h1>

                {/* CTAs on last scene */}
                {index === scenes.length - 1 && currentScene === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
                  >
                    <Link
                      href="/adopt"
                      className="px-8 py-4 bg-coral text-white rounded-full font-medium hover:bg-coral/90 transition-all shadow-sticker hover:shadow-card"
                    >
                      Meet the animals
                    </Link>
                    <Link
                      href="/report-an-animal"
                      className="px-8 py-4 bg-white text-coral border-2 border-coral rounded-full font-medium hover:bg-coral/10 transition-all"
                    >
                      Help a rescue
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            ))}

            {/* Handwritten note - only on first scene */}
            {currentScene === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-12 right-4 md:right-12 pointer-events-none"
              >
                <div className="relative">
                  <ArrowDown className="w-8 h-8 text-coral absolute -left-10 -top-2 rotate-12" />
                  <p className="handwritten text-xl md:text-2xl rotate-2">
                    This little troublemaker
                    <br />
                    will guide you
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: currentScene === 0 ? 1 : 0 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-8 h-8 text-coral" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
