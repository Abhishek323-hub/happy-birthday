'use client';

import Image from 'next/image';
import BirthdayHero from '@/components/BirthdayHero';
import PhotoGallery from '@/components/PhotoGallery';
import CelebrationBackground from '@/components/CelebrationBackground';
import WishMessage from '@/components/WishMessage';
import TouchToStart from '@/components/TouchToStart';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/bg.jpg"
          alt="Celebration Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-purple-950/40 to-black/60 backdrop-blur-[2px]" />
      </div>

      {/* Touch-to-start overlay (handles music + fireworks) */}
      <TouchToStart />

      {/* Content Layer */}
      <div className="relative z-10">
        <CelebrationBackground />
        <BirthdayHero />
        <PhotoGallery />
        <WishMessage />
      </div>
    </main>
  );
}
