import Header from '@/components/Header';
import MainServices from '@/components/MainServices';
import HowItWorks from '@/components/HowItWorks';
import ReviewCarousel from '@/components/ReviewCarousel';
import CaseStudys from '@/components/CaseStudys';

function page() {
  return (
    <div className="relative">
      {/* Navbar */}

      <Header />

      <MainServices />
      <HowItWorks />
      <CaseStudys />
      <ReviewCarousel />
    </div>
  );
}

export default page;
