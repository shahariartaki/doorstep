import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Services from '@/components/Services';
import ServiceMap from '@/components/ServiceMap';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="service-map">
        <ServiceMap />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </main>
  );
}