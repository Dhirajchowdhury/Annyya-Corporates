'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { DANKUNI_SMART_CITY } from '@/config/company';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Container } from '@/components/layout/Container';

export interface HeroSectionProps {
  posterSrc: string;
  videoMp4Src?: string | null;
  videoWebmSrc?: string | null;
}

export function HeroSection({
  posterSrc,
  videoMp4Src = null,
  videoWebmSrc = null,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const hasVideoSource = Boolean((videoMp4Src || videoWebmSrc) && !videoFailed);

  useEffect(() => {
    if (!hasVideoSource || !videoRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [hasVideoSource]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      aria-label="Annya Corporate introduction"
      className="relative flex min-h-[580px] sm:min-h-[640px] lg:min-h-[calc(100dvh-4rem)] lg:max-h-[900px] w-full flex-col justify-between overflow-hidden bg-[#0B1626] text-white"
    >
      {/* Background Media Layer: Instant static poster + seamless video transition when supplied */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={posterSrc}
          alt="Aerial perspective of master-planned green residential township in West Bengal"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center scale-[1.02]"
        />

        {hasVideoSource && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterSrc}
            onCanPlay={() => setVideoReady(true)}
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {videoWebmSrc && <source src={videoWebmSrc} type="video/webm" />}
            {videoMp4Src && <source src={videoMp4Src} type="video/mp4" />}
          </video>
        )}

        {/* Measured multi-stop gradient scrims guaranteeing WCAG contrast across frames */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07111E]/92 via-[#0B192C]/72 to-[#0B192C]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111E]/90 via-transparent to-[#07111E]/45" />
      </div>

      {/* Main Hero Content */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={MOTION_TRANSITION.standard}
          className="max-w-3xl"
        >
          <p className="mb-4 flex flex-wrap items-center gap-2 text-[length:var(--text-label)] font-medium text-[#A8DF6E]">
            <span>Annya Corporate Pvt. Ltd.</span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span className="text-white/85">Dankuni &amp; Hooghly Real Estate</span>
          </p>

          <h1 className="font-display text-[length:var(--text-display)] font-semibold leading-[1.06] tracking-[-0.025em] text-white [text-wrap:balance]">
            Planned Communities and Land Investments Built for Lasting Value
          </h1>

          <p className="mt-5 max-w-2xl text-[length:var(--text-body-lg)] leading-[1.65] text-white/85">
            Anchored by our flagship residential plotting development{' '}
            <strong className="font-medium text-white">Dankuni Smart City</strong>, Annya
            Corporate delivers structured real-estate projects, legal clarity, and guided
            home-finance support across Hooghly and Greater Kolkata.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <Link
              href={DANKUNI_SMART_CITY.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-green)] px-6 py-3 text-[length:var(--text-body-sm)] font-semibold text-[#0B1904] hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Dankuni Smart City</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/30 bg-[#0B1626]/55 px-6 py-3 text-[length:var(--text-body-sm)] font-medium text-white backdrop-blur-sm hover:bg-[#0B1626]/80 hover:border-white/50 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Our Projects</span>
            </Link>
          </div>
        </motion.div>
      </Container>

      {/* Bottom Grounding Strip + Optional Video Motion Control */}
      <div className="relative z-10 border-t border-white/15 bg-[#07111E]/65 backdrop-blur-sm">
        <Container className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[length:var(--text-caption)] text-white/80">
            <span>
              <strong className="font-medium text-white">Flagship:</strong> Dankuni Smart City (Hooghly)
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              |
            </span>
            <span>
              <strong className="font-medium text-white">Real Estate Arm:</strong> Nijashree Awas
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              |
            </span>
            <span>Legal Documentation &amp; Home Loan Advisory</span>
          </div>

          {hasVideoSource && videoReady && (
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              className="inline-flex min-h-[36px] items-center gap-1.5 self-start sm:self-auto rounded-[var(--radius-sm)] border border-white/25 bg-white/10 px-3 py-1.5 text-[length:var(--text-caption)] font-medium text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Video</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play Video</span>
                </>
              )}
            </button>
          )}
        </Container>
      </div>
    </section>
  );
}
