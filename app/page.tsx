import HeroSection from "./components/sections/HeroSection";
import { TestimonialSection } from "./components/sections/TestimonialSection";
import PricingSection from "./components/sections/PricingSection";
import FAQsSection from "./components/sections/FAQsSection";
import WhyUseSection from "./components/sections/WhyUseSection";
import CaseStudies from "./components/sections/CaseStudies";
import CallCalendar from "./components/sections/CallCalendar";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[url('/Images/bg-dark.jpg')] bg-cover bg-bottom bg-no-repeat">
      <HeroSection />
      <CaseStudies />
      <div className="bg-white">
        <WhyUseSection />
        <TestimonialSection />
      </div>
      <PricingSection />
      <CallCalendar />
      <FAQsSection />
    </div>
  );
}
