"use client";

import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import NavbarBase from '@/components/navigation/NavbarBase';
import BillboardHero from '@/components/sections/layouts/hero/BillboardHero';
import SocialsAbout from '@/components/sections/layouts/about/SocialsAbout';
import HowToBuy3D from '@/components/sections/layouts/howtobuy/3DHTB';
import BigNumberTokenomics from '@/components/sections/layouts/tokenomics/BigNumberTokenomics';
import FooterLogoEmphasisBackgroundGradient from '@/components/footer/FooterLogoEmphasisBackgroundGradient';
import { Shield, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: "funAndTrendy", colorTemplate: 1, textAnimation: "slide" }}>
      <NavbarBase
        logoSrc="/images/logo.svg"
        logoAlt="PawMemecoin Logo"
        leftButtonText="Get Paw"
        className="bg-white"
        buttonClassName="bg-accent text-white"
      />

      <div id="hero" data-section="hero" className="scroll-mt-24">
        <BillboardHero title="Welcome to PawMemecoin" subtitle="Join the Pawmemecoin fun!" />
      </div>

      <div id="about" data-section="about" className="scroll-mt-24">
        <SocialsAbout title="About PawMemecoin" descriptions={["A friendly and curious token.", "Join our community of paw lovers!"]} />
      </div>

      <div id="how-to-buy" data-section="how-to-buy" className="scroll-mt-24">
        <HowToBuy3D title="How to Buy" steps={[{ title: "Step 1", description: "Join our community.", image: "/images/placeholder1.avif", position: "left", isCenter: false }, { title: "Step 2", description: "Get your wallet ready.", image: "/images/placeholder2.avif", position: "center", isCenter: true }, { title: "Step 3", description: "Buy PawMemecoin!", image: "/images/placeholder3.avif", position: "right", isCenter: false }]} />
      </div>

      <div id="tokenomics" data-section="tokenomics" className="scroll-mt-24">
        <BigNumberTokenomics title="Tokenomics Overview" description="Explore the PawMemecoin token metrics." kpiItems={[{ value: "1M", description: "Total Supply", longDescription: "Total coins available to market", icon: Shield }, { value: "500k", description: "Market Cap", longDescription: "Current market valuation", icon: ArrowRight }]} />
      </div>

      <div id="footer" data-section="footer" className="scroll-mt-24">
        <FooterLogoEmphasisBackgroundGradient logoSrc="/images/logo.svg" logoAlt="PawMemecoin Logo" logoText="PawMemecoin" items={[{ label: "Privacy Policy", onClick: () => console.log('Privacy clicked') }, { label: "Terms of Service", onClick: () => console.log('Terms clicked') }]} className="bg-gradient-to-r from-accent to-secondary" />
      </div>
    </SiteThemeProvider>
  );
}