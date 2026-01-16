import Navbar from '@/components/common/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import AcademicExcellence from '@/components/sections/AcademicExcellence';
import StudentLife from '@/components/sections/StudentLife';
import Facilities from '@/components/sections/Facilities';
import WhyChoose from '@/components/sections/WhyChoose';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/sections/Footer';

export default function Home() {
  const heroData = {
    title: 'Welcome to Baraka Academy',
    subtitle: 'Soaring High',
    description:
      'Empowering young minds in Baringo County through academic excellence, Christian values, and holistic development. Where every child\'s potential takes flight.',
    buttons: [
      { text: 'Enroll Your Child', href: '#enroll', variant: 'primary' as const },
      { text: 'Book a School Visit', href: '#contact', variant: 'secondary' as const },
    ],
  };

  return (
    <main className="pt-16 sm:pt-20">
      <Navbar />
      <Hero {...heroData} />
      <About />
      <AcademicExcellence />
      <StudentLife />
      <Facilities />
      <WhyChoose />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
