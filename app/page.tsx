import HeroSection from "./components/sections/HeroSection";
import WhyUsSection from "./components/sections/WhyUsSection";
import { TestimonialSection } from "./components/sections/TestimonialSection";
import PricingSection from "./components/sections/PricingSection";
import FAQsSection from "./components/sections/FAQsSection";
import CTASection from "./components/sections/CTASection";
import Footer from "./components/layout/Footer";
import BookButton from "./components/BookButton";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[url('/Images/bg-dark.jpg')] bg-cover bg-center bg-no-repeat ">
      <HeroSection />
      <WhyUsSection />
      <TestimonialSection />
      <PricingSection />
      <FAQsSection />
      <CTASection />
      <Footer />
      <BookButton />
    </div>
  );
}
