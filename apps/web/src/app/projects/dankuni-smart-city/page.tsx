import type { Metadata } from 'next';
import { discoverDankuniMediaAssets } from '@/lib/media';
import { SiteHeader } from '@/components/navigation/SiteHeader';
import { DankuniNavigation } from '@/components/dankuni/DankuniNavigation';
import { DankuniHero } from '@/components/dankuni/DankuniHero';
import { DankuniOverview } from '@/components/dankuni/DankuniOverview';
import { DankuniLocation } from '@/components/dankuni/DankuniLocation';
import { DankuniAmenities } from '@/components/dankuni/DankuniAmenities';
import { DankuniGallery } from '@/components/dankuni/DankuniGallery';
import { DankuniWhyChoose } from '@/components/dankuni/DankuniWhyChoose';
import { DankuniEnquiry } from '@/components/dankuni/DankuniEnquiry';
import { DankuniFooter } from '@/components/dankuni/DankuniFooter';
import { DankuniScrollChoreography } from '@/components/dankuni/DankuniScrollChoreography';

export const metadata: Metadata = {
  title: 'Dankuni Smart City | Flagship Plotted Community',
  description:
    'Dankuni Smart City by Annya Corporate Pvt. Ltd. offers 720 to 3,600 sq. ft. demarcated residential plots in Dankuni, Hooghly near Durgapur Expressway (NH-2) and Delhi World Public School.',
  openGraph: {
    title: 'Dankuni Smart City | Annya Corporate Pvt. Ltd.',
    description:
      'Flagship residential land plotting development in Dankuni, Hooghly with 14–16 ft internal metal roads, 24/7 CCTV security, natural ponds, and recreation amenities.',
    type: 'website',
  },
};

export default function DankuniSmartCityPage() {
  const media = discoverDankuniMediaAssets();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <SiteHeader currentPath="/projects/dankuni-smart-city" logoSrc={media.brandLogoSrc} />
      <DankuniNavigation />

      <main className="flex-1">
        <DankuniScrollChoreography>
          <DankuniHero
            posterSrc={media.heroPosterSrc}
            videoMp4Src={media.heroVideoMp4Src}
            videoWebmSrc={media.heroVideoWebmSrc}
          />
          <DankuniOverview />
          <DankuniLocation />
          <DankuniAmenities />
          <DankuniGallery />
          <DankuniWhyChoose />
          <DankuniEnquiry />
        </DankuniScrollChoreography>
      </main>

      <DankuniFooter logoSrc={media.brandLogoSrc} />
    </div>
  );
}
