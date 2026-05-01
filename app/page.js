import HeroSlider from '@/components/sections/HeroSlider';
import TrustBar from '@/components/sections/TrustBar';
import CategoryGrid from '@/components/sections/CategoryGrid';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BestSellers from '@/components/sections/BestSellers';

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TrustBar />
      <CategoryGrid />
      <FeaturedProducts />
      <BestSellers />
    </>
  );
}
