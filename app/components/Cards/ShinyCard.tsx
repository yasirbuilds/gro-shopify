"use client";

import { useCallback, useRef } from "react";
import { useMousePosition } from "@/app/Hooks/useMousePosition";
import { cn } from "@/app/lib/utils";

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
        "group relative md:w-8/12 mx-auto min-w-fit max-w-full overflow-hidden rounded-2xl border border-gray-500 p-6 shadow-lg h-96 content-center",
        className
      )}
      data-aos="fade-up"
    >
      <div
        ref={overlayRef}
        className="-z-1 absolute h-64 w-64 rounded-full bg-linearGray opacity-0 bg-blend-soft-light blur-3xl transition-opacity group-hover:opacity-20"
        style={{
          transform: "translate(var(--x), var(--y))",
        }}
      />

      <h2 className="md:text-3xl text-2xl font-semibold text-center">
        Ready to Upgrade Your Shopify Store?
      </h2>
      <p className="text-center mt-3 text-gray-300">
        Transform your business with Gro Shopify Hydrogen. Faster, better,
        effortless.
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-5 mt-10">
        <button className="px-7 md:px-0 py-2.5 md:w-56 rounded-md bg-bigo hover:scale-105 duration-300 transition transform">
          Book a Free Consultation
        </button>
        <button className="px-7 md:px-0 py-2.5 md:w-56 rounded-md border-[1px] border-purple-700 hover:scale-105 duration-300 transition transform">
          Start My Upgrade Now
        </button>
      </div>
    </div>
  );
}
