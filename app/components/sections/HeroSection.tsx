"use client";
import Link from "next/link";
import MaxWidthWrapper from "../MaxWidthWrapper";
import Image from "next/image";
import { globeConfig, sampleArcs } from "@/app/data/globeData";
import dynamic from "next/dynamic";
const World = dynamic(() => import("../animation/worldGlobe"), {
  ssr: false,
});

const HeroSection = () => {
  const tagClasses =
    "flex items-center justify-center text-xs md:text-sm border border-white/80 px-5 py-2 rounded-full";

  return (
    <section>
      <MaxWidthWrapper className="overflow-hidden">
        <div
          className="flex flex-col min-h-screen justify-center items-center uppercase"
          data-aos="zoom-in"
        >
          <div className="flex items-center justify-between">
            <div className="w-full md:w-[45%]">
              <div className="flex items-center justify-center md:justify-start space-x-4 mb-6">
                <span className={`${tagClasses}`}>lifetime warranty</span>
                <span className={`${tagClasses} bg-white text-black`}>
                  free updates
                </span>
              </div>
              <h1 className="md:text-5xl text-3xl text-center md:text-left uppercase !leading-[1.1] font-bold">
                Increase Your Revenue{" "}
                <span className="bg-gradient-to-r from-[#8a56e9d9] via-[#59569fd9] to-[#8a56e9d9] inline-block text-transparent bg-clip-text">
                  {" "}
                  Up To 2x{" "}
                </span>{" "}
                in Just 2 Months
              </h1>
              <p className="text-zinc-300 text-center md:text-left mt-7 font-medium md:text-lg mb-6">
                Gro Shopify is a Product by{" "}
                <a href="https://bigosoft.us/">Big Ω Soft LLC</a> that leverages
                Hydrogen framework by Shopify to deliver you a no-code Shopify
                Plus experience on Shopify Basic. Not only do you save 2000$ per
                month but get the pro level features with lifetime warranty and
                free updates. Upgrade now from your traditional Shopify Online
                store and experience the improved conversions.
              </p>
              <Link
                href="https://g.co/kgs/k9pTuZg"
                target="_blank"
                className="flex items-center justify-center md:justify-start"
              >
                <Image
                  src="/Images/google.png"
                  alt="google"
                  height={150}
                  width={150}
                  className="mr-4"
                />
                <div className="flex space-x-2">
                  {[...Array(5)].map((_, index) => (
                    <span key={index} className="text-yellow-500 text-3xl">
                      ★
                    </span>
                  ))}
                </div>
              </Link>
              <div className="hidden lg:block my-6">
                <Link
                  href={"#call-to-action"}
                  className="px-5 py-2.5 rounded-lg bg-bigo hover:scale-105 duration-300 transition transform text-white"
                >
                  Book Call Now!
                </Link>
              </div>
              <div className="flex md:hidden items-center justify-center md:justify-start gap-5 -mb-20 pt-16">
                <Link
                  href="#call-to-action"
                  className="px-2 py-2.5 w-56 rounded-md bg-bigo hover:scale-105 duration-300 transition transform flex items-center justify-center"
                >
                  Get free A.I Audit
                </Link>
              </div>
            </div>
            <div className="w-full md:w-[55%] overflow-hidden hidden md:flex items-center justify-center">
              <div className="absolute w-full md:h-screen z-10">
                <World data={sampleArcs} globeConfig={globeConfig} />
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
};

export default HeroSection;
