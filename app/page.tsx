import HeroSection from '@/components/HeroSection';
import ProductIntro from '@/components/ProductIntro';
import ProductGallery from '@/components/ProductGallery';
import PricingSection from '@/components/PricingSection';
import OrderForm from '@/components/OrderForm';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductIntro />
      <ProductGallery />
      <PricingSection />
      <OrderForm />
      <ContactSection />
    </main>
  );
}
