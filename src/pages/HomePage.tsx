import Hero from '../components/Hero';
import PainPoints from '../components/PainPoints';
import Countdown from '../components/Countdown';
import Services from '../components/Services';
import BeforeAfter from '../components/BeforeAfter';
import WhyChooseUs from '../components/WhyChooseUs';
import About from '../components/About';
import Reviews from '../components/Reviews';
import Process from '../components/Process';
import Guarantee from '../components/Guarantee';
import UrgencyBanner from '../components/UrgencyBanner';
import AppointmentForm from '../components/AppointmentForm';
import FAQ from '../components/FAQ';
import Newsletter from '../components/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PainPoints />
      <Countdown />
      <Services />
      <BeforeAfter />
      <WhyChooseUs />
      <About />
      <Reviews />
      <Process />
      <Guarantee />
      <UrgencyBanner />
      <AppointmentForm />
      <FAQ />
      <Newsletter />
    </>
  );
}
