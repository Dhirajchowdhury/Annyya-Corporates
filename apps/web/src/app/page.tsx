import type { Metadata } from 'next';
import { discoverLocalMediaAssets } from '@/lib/media';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { HeroSection } from '@/components/home/HeroSection';
import { HomeScrollChoreography } from '@/components/home/HomeScrollChoreography';
import { AboutSection } from '@/components/home/AboutSection';
import { FeaturedProjectsSection } from '@/components/home/FeaturedProjectsSection';
import { DankuniHighlightSection } from '@/components/home/DankuniHighlightSection';
import { WhyChooseSection } from '@/components/home/WhyChooseSection';
import { EnquirySection } from '@/components/home/EnquirySection';
import { SiteFooter } from '@/components/layout/SiteFooter';

export const metadata: Metadata = {
  title: 'Annya Corporate Pvt. Ltd. | Dankuni Smart City & Real Estate Developments',
  description:
    'Explore Dankuni Smart City and regional real-estate developments by Annya Corporate Pvt. Ltd. across Hooghly and Greater Kolkata, backed by transparent legal and home-finance guidance.',
};

export default function HomePage() {
  const {
    heroVideoMp4Src,
    heroVideoWebmSrc,
    heroPosterSrc,
    brandLogoSrc,
  } = discoverLocalMediaAssets();

  return (
    <div className="min-h-dvh flex flex-col">
      <SiteHeader currentPath="/" logoSrc={brandLogoSrc} />

      <main className="flex-1">
        <HeroSection
          posterSrc={heroPosterSrc}
          videoMp4Src={heroVideoMp4Src}
          videoWebmSrc={heroVideoWebmSrc}
        />

        <HomeScrollChoreography>
          <AboutSection />
          <FeaturedProjectsSection />
          <DankuniHighlightSection />
          <WhyChooseSection />
          <EnquirySection />
        </HomeScrollChoreography>
      </main>

      <SiteFooter logoSrc={brandLogoSrc} />
    </div>
  );
}
