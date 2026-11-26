'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDownRight, ArrowRight, MapPin, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { DANKUNI_PROJECT_PROFILE } from '@/config/dankuni-smart-city';
import { MOTION_TRANSITION } from '@/lib/motion';
import { Container } from '@/components/layout/Container';

export interface DankuniHeroProps {
  posterSrc: string;
  videoMp4Src?: string | null;
  videoWebmSrc?: string | null;
}

export function DankuniHero({
  posterSrc,
  videoMp4Src = null,
  videoWebmSrc = null,
}: DankuniHeroProps) {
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
      aria-label="Dankuni Smart City introduction"
      className="relative flex min-h-[560px] sm:min-h-[620px] lg:min-h-[calc(100dvh-7rem)] lg:max-h-[860px] w-full flex-col justify-between overflow-hidden bg-[#08101C] text-white"
    >
      {/* Background Visual Layer: Architectural poster + automatic video activation when supplied */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="dankuni-hero-media relative -top-[6%] h-[112%] w-full">
          <Image
            src={posterSrc}
            alt="Aerial golden hour architectural perspective of Dankuni Smart City plotted community"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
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
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#07111E]/92 via-[#0B192C]/72 to-[#0B192C]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111E]/92 via-transparent to-[#07111E]/50" />
      </div>

      {/* Main Hero Copy */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-10 sm:py-16 lg:py-20">
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={MOTION_TRANSITION.standard}
          className="max-w-3xl"
        >
          <p className="mb-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-2 text-[length:var(--text-label)] font-medium text-[#A8DF6E]">
            <span>{DANKUNI_PROJECT_PROFILE.title}</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/45">
              ·
            </span>
            <span className="text-white/85">
              A Flagship Development by {DANKUNI_PROJECT_PROFILE.developer}
            </span>
          </p>

          <h1 className="font-display text-[length:var(--text-display)] font-semibold leading-[1.06] tracking-[-0.025em] text-white [text-wrap:balance]">
            {DANKUNI_PROJECT_PROFILE.heroHeadline}
          </h1>

          <p className="mt-5 max-w-2xl text-[length:var(--text-body-lg)] leading-[1.65] text-white/85">
            {DANKUNI_PROJECT_PROFILE.heroDescription}
          </p>

          <div className="mt-5 flex items-start gap-2.5 text-[length:var(--text-body-sm)] text-white/90">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#A8DF6E]"
              aria-hidden="true"
            />
            <span>{DANKUNI_PROJECT_PROFILE.locationIndicator}</span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href="#overview"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--brand-green)] px-6 py-3 text-[length:var(--text-body-sm)] font-semibold text-[#0B1904] hover:bg-[var(--brand-green-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore the Project</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/30 bg-[#0B1626]/55 px-6 py-3 text-[length:var(--text-body-sm)] font-medium text-white backdrop-blur-sm hover:bg-[#0B1626]/80 hover:border-white/50 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Enquire About Plots</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </Container>

      {/* Bottom Verified Project Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#07111E]/75 backdrop-blur-sm">
        <Container className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5 flex-1">
            <div>
              <dt className="text-[length:var(--text-caption)] text-white/65">Plot Offerings</dt>
              <dd className="text-[length:var(--text-body-sm)] font-medium text-white tabular-nums">
                {DANKUNI_PROJECT_PROFILE.plotRange}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--text-caption)] text-white/65">Plot Options</dt>
              <dd className="text-[length:var(--text-body-sm)] font-medium text-white">
                {DANKUNI_PROJECT_PROFILE.plotTypes}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--text-caption)] text-white/65">Road Network</dt>
              <dd className="text-[length:var(--text-body-sm)] font-medium text-white tabular-nums">
                {DANKUNI_PROJECT_PROFILE.roadWidths}
              </dd>
            </div>
            <div>
              <dt className="text-[length:var(--text-caption)] text-white/65">
                Possession Target
              </dt>
              <dd className="text-[length:var(--text-body-sm)] font-medium text-[#A8DF6E] tabular-nums">
                {DANKUNI_PROJECT_PROFILE.possessionTarget}
              </dd>
            </div>
          </dl>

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
