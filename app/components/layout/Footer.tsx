import Link from "next/link";
import { Logo } from "../global/Logo";
import CTASection from "../sections/CTASection";

const Menu = [
  { name: "Why Choose Us", url: "#why-us" },
  { name: "Testimonials", url: "#testimonials" },
  { name: "Pricing", url: "#pricing" },
  { name: "FAQ", url: "#faq" },
];

const Footer = () => {
  return (
    <footer className="text-center font-medium text-white py-5 flex flex-col items-center bg-[url('/Images/blur-bg.png')] bg-cover bg-bottom bg-black w-full">
      <CTASection />
      <Logo labelSize="2xl" />
      <div className="flex items-center md:gap-12 gap-7 mt-7">
        {Menu.map((menu, index) => (
          <Link key={index} href={menu.url}>
            <p className="text-white font-medium">{menu.name}</p>
          </Link>
        ))}
      </div>
      <div className="border-t-[1px] border-gray-700 w-7/12 flex justify-center mt-9 pt-9 text-center">
        Powered by Big O Soft LLC.
      </div>
    </footer>
  );
};

export default Footer;
