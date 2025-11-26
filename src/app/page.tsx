import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SdkSection from '@/components/SdkSection';
import DocsSection from '@/components/DocsSection';
import TerraformSection from '@/components/TerraformSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <SdkSection />
      <DocsSection />
      <TerraformSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
