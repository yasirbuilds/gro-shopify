import HeroSection from "./components/sections/HeroSection";
import WhyUsSection from "./components/sections/WhyUsSection";
import { TestimonialSection } from "./components/sections/TestimonialSection";
import PricingSection from "./components/sections/PricingSection";
import FAQsSection from "./components/sections/FAQsSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[url('/Images/bg-dark.jpg')] bg-cover bg-bottom bg-no-repeat ">
      <HeroSection />
      <WhyUsSection />
      <TestimonialSection />
      <PricingSection />
      <FAQsSection />
    </div>
  );
}
