"use client";

import { useEffect, useState } from "react";
import { Logo } from "../global/Logo";
import Link from "next/link";
import { X, Menu as MenuIcon } from "lucide-react";

const Menu = [
  { name: "Why Choose Us", url: "#why-us" },
  { name: "Testimonials", url: "#testimonials" },
  { name: "Pricing", url: "#pricing" },
  { name: "FAQ", url: "#faq" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  }; 

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 lg:mx-12 py-4 lg:px-5 px-2 flex justify-between items-center ${
        isScrolled
          ? "bg-black border border-[#ccc] mt-2 rounded-2xl lg:mx-7 mx-4"
          : "bg-transparent lg:mx-7 mt-5 rounded-2xl"
      }`}
    >
      <div>
        <Logo />
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-12">
        {Menu.map((menu, index) => (
          <Link key={index} href={menu.url}>
            <p className="text-white text-lg font-medium">{menu.name}</p>
          </Link>
        ))}
      </div>
      
      {/* Desktop CTA Button */}
      <div className="hidden lg:block">
        <button className="px-5 py-2.5 rounded-lg bg-bigo hover:scale-105 duration-300 transition transform text-white">
          Get In Touch
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden">
        <button onClick={toggleSidebar}>
          <MenuIcon className="text-white text-3xl" />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[100vw] bg-white z-50 transform transition-transform duration-500 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-4">
          {/* Close icon */}
          <button onClick={toggleSidebar}>
            <X className="text-3xl text-black" />
          </button>
        </div>
        
        {/* Mobile Sidebar Content */}
        <div className="p-4">
          <div className="space-y-7">
            {Menu.map((menu, index) => (
              <Link key={index} href={menu.url} onClick={toggleSidebar}>
                <div className="text-black text-xl font-medium py-2 border-b border-gray-300">
                  {menu.name}
                </div>
              </Link>
            ))}
            <button 
              className="w-full px-5 py-2.5 rounded-lg bg-bigo hover:scale-105 duration-300 transition transform text-white"
              onClick={toggleSidebar}
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={toggleSidebar}
        ></div>
      )}
    </header>
  );
};

export default Header;