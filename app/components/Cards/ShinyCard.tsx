"use client";

import { useCallback, useRef } from "react";
import { useMousePosition } from "@/app/Hooks/useMousePosition";
import { cn } from "@/app/lib/utils";
import Image from "next/image";

export default function ShinyCard({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const update = useCallback(({ x, y }: { x: number; y: number }) => {
    if (!overlayRef.current) {
      return;
    }

    const { width, height } = overlayRef.current?.getBoundingClientRect() ?? {};
    const xOffset = x - width / 2;
    const yOffset = y - height / 2;

    overlayRef.current?.style.setProperty("--x", `${xOffset}px`);
    overlayRef.current?.style.setProperty("--y", `${yOffset}px`);
  }, []);

  useMousePosition(containerRef, update);

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative md:w-[90%] mx-auto overflow-hidden rounded-2xl border border-gray-500 shadow-lg h-96 flex items-center bg-[#eeeeee]",
        className
      )}
      data-aos="fade-up"
    >
      <div
        ref={overlayRef}
        className="-z-1 absolute h-64 w-64 rounded-full bg-black opacity-0 bg-blend-soft-light blur-3xl transition-opacity group-hover:opacity-25"
        style={{
          transform: "translate(var(--x), var(--y))",
        }}
      />

      {/* Left side - Content */}
      <div className="w-[55%] p-8 space-y-6 z-10">
        <h2 className="text-4xl font-semibold text-black">
          Ready to Upgrade Your Shopify Store?
        </h2>
        <p className="text-lg text-gray-800">
          Transform your business with Gro Shopify Hydrogen. Faster, better,
          effortless.
        </p>

        <div className="flex flex-col md:flex-row items-start gap-5">
          <button className="px-7 py-2.5 w-full md:w-56 rounded-md bg-bigo hover:scale-105 duration-300 transition transform">
            Book a Free Consultation
          </button>
          <button className="px-7 py-2.5 w-full md:w-56 rounded-md border-[1px] border-purple-700 hover:scale-105 duration-300 transition transform text-black">
            Start My Upgrade Now
          </button>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="w-[45%] h-full relative">
        <Image 
          src="/Images/CTA_Image.jpeg" 
          alt="Shopify Store Upgrade" 
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        />
      </div>
    </div>
  );
}