import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { CollectionsSection } from '@/components/collections-section';
import { WorkStages } from '@/components/work-stages';
import { WhyUs } from '@/components/why-us';
import { Production } from '@/components/production';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';
import { FloatingContactButton } from '@/components/floating-contact-button';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Production />
        <CollectionsSection />
        <WhyUs />
        <WorkStages />
        <ContactForm />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  );
}
