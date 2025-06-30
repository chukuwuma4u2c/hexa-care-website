
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import WhyHexacareSection from '@/components/home/WhyHexacareSection';

const Home = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <ServicesSection />
      <WhyHexacareSection />
    </div>
  );
};

export default Home;
