import Navbar from '@/components/feature/Navbar';
import Hero from './components/Hero';
import FeaturedDestinations from './components/FeaturedDestinations';
import HowItWorks from './components/HowItWorks';
import PlannerPreview from './components/PlannerPreview';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <Hero />
        <FeaturedDestinations />
        <HowItWorks />
        <PlannerPreview />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}