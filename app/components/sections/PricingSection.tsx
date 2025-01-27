"use client";
import React, { useCallback, useRef } from "react";
import { Check } from "lucide-react";
import Image from "next/image";
import { useMousePosition } from "@/app/Hooks/useMousePosition";
import MaxWidthWrapper from "../MaxWidthWrapper";

const PricingData = [
  {
    imageIcon: "/Images/Data.png",
    packageName: "Starter Plan",
    description: "For small stores looking to scale.",
    price: "$250",
    details: [
      "Lifetime warranty included.",
      "Free updates forever.",
      "No hidden fees.",
      "Basic email support.",
      "Access to core features only.",
      "Perfect for up to 3 team members.",
    ],
  },
  {
    imageIcon: "/Images/Data.png",
    packageName: "Growth Plan",
    description: "For growing merchants ready for high performance.",
    price: "$500",
    details: [
      "Lifetime warranty included.",
      "Free updates forever.",
      "No hidden fees.",
      "Priority email support.",
      "Access to advanced analytics.",
      "Ideal for teams of up to 10 members.",
      "Enhanced security features included.",
    ],
  },
  {
    imageIcon: "/Images/Data.png",
    packageName: "Enterprise Plan",
    description: "Custom solutions for larger businesses.",
    price: "$1000",
    details: [
      "Lifetime warranty included.",
      "Free updates forever.",
      "No hidden fees.",
      "Dedicated account manager.",
      "Custom integrations available.",
      "24/7 premium support.",
      "Scalable for unlimited team members.",
      "Exclusive access to enterprise-only features.",
    ],
  },
];

const ShinyPricingCard = ({ item, index }: { item: any; index: any }) => {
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
      key={index}
      className="group relative flex-1 min-w-[250px] flex flex-col rounded-xl border border-gray-600 p-4 overflow-hidden"
    >
      <div
        ref={overlayRef}
        className="-z-1 absolute h-64 w-64 rounded-full bg-linearGray opacity-0 bg-blend-soft-light blur-3xl transition-opacity group-hover:opacity-20"
        style={{
          transform: "translate(var(--x), var(--y))",
        }}
      />

      <div className="relative z-10 flex-grow">
        <div className="bg-linearGray p-2 rounded-full w-9 mb-2">
          <Image src={item.imageIcon} alt="Icon Image" height={25} width={25} />
        </div>
        <p className="text-xl my-1">{item.packageName}</p>
        <p className="text-sm">{item.description}</p>
        <p className="text-2xl font-bold my-3">{item.price}</p>
        <div className="space-y-1.5 mt-5">
          {item.details.map((detail: any, idx: any) => (
            <div key={idx} className="flex items-center gap-x-3">
              <Check className="h-4 w-4 text-purple-500" />
              <p className="text-sm">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PricingSection = () => {
  return (
    <MaxWidthWrapper className="relative text-white px-4 md:px-20 !py-28">
      <div className="relative z-10" id="pricing">
        <div className="flex flex-col items-center max-w-xl mx-auto px-4">
          <p className="uppercase text-purple-500 text-sm font-medium">
            Pricing
          </p>
          <h2 className="md:text-4xl text-2xl my-2 font-semibold">
            Flexible, Transparent Pricing
          </h2>
          <p className="capitalize text-gray-300">
            No upfront costs. Just straightforward pricing to fit your needs.
          </p>
        </div>
        <div className="flex flex-wrap justify-between gap-5 mt-7">
          {PricingData.map((item, index) => (
            <ShinyPricingCard key={index} item={item} index={index} />
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-5 mt-10">
          <button className="px-5 md:px-0 py-2.5 md:w-48 w-52 rounded-md bg-bigo hover:scale-105 duration-300 transition transform">
            Compare Plans
          </button>
          <button className="px-5 md:px-0 py-2.5 md:w-48 w-52 rounded-md border-[1px] border-purple-700 hover:scale-105 duration-300 transition transform">
            Get a Custom Quote
          </button>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default PricingSection;
