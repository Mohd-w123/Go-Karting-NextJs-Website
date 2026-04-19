import Navigation from '@/components/Navigation';
import HeroSlider from '@/components/HeroSlider';
import AboutSection from '@/components/AboutSection';
import BirthdaySection from '@/components/BirthdaySection';
import PricingSection from '@/components/PricingSection';
import GallerySection from '@/components/GallerySection';
import BlogSection from '@/components/BlogSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Navigation />
      <HeroSlider />
      <AboutSection />
      <BirthdaySection />
      <PricingSection />
      <GallerySection />
      {/* <BlogSection /> */}
      <Footer />
    </div>
  );
}
