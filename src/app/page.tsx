import HeroSection from '@/features/landing/components/HeroSection';
import MissionSection from '@/features/landing/components/MissionSection';
import FeaturedProducts from '@/features/landing/components/FeaturedProducts';
import InstagramSection from '@/features/landing/components/InstagramSection';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MissionSection />
        <FeaturedProducts />
        <InstagramSection />
      </main>
      <Footer />
    </>
  );
}
