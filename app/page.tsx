import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WaveDivider } from "@/components/wave-divider";
import { Tagline } from "@/components/tagline";
import { FeaturedItems } from "@/components/featured-items";
import { BurgerShowcase } from "@/components/burger-showcase";
import { ImpactStats } from "@/components/impact-stats";
import { Testimonials } from "@/components/testimonials";
import { ImageGrid } from "@/components/image-grid";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-secondary">
      <Navbar />
      <Hero />
      {/* <WaveDivider /> */}
      <Tagline />
      <FeaturedItems />
      {/* <BurgerShowcase /> */}
      {/* <ImpactStats /> */}
      <Testimonials />
      <ImageGrid />
      <CTASection />
      <Footer />
    </main>
  );
}
