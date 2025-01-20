import Image from "next/image";
import MaxWidthWrapper from "../MaxWidthWrapper";
import DiagonalLines from "../animata/diagonal-lines";

const CTASection = () => {
  return (
    <section className="relative md:-top-60 -top-56">
      <MaxWidthWrapper className="flex flex-col justify-center items-center">
        <DiagonalLines
          color="#d6d6d6"
          spacing={12}
          className="md:w-[90%] mx-auto rounded-xl bg-[#eeeeee]"
        >
          <div
            className="overflow-hidden rounded-xl md:h-96 h-full flex flex-col md:flex-row items-center bg-white/10">
            {/* Left side - Content */}
            <div className="md:w-[55%] p-8 space-y-6 z-10">
              <h2 className="text-4xl font-semibold text-black">
                Ready to Upgrade Your Shopify Store?
              </h2>
              <p className="text-lg text-gray-800">
                Transform your business with Gro Shopify Hydrogen. Faster,
                better, effortless.
              </p>

              <div className="flex flex-col md:flex-row items-start gap-5">
                <button className="px-7 py-2.5 w-full md:w-64 rounded-md bg-bigo hover:scale-105 duration-300 transition transform">
                  Book a Free Consultation
                </button>
                <button className="px-7 py-2.5 w-full md:w-64 rounded-md border-[1px] border-purple-700 hover:scale-105 duration-300 transition transform text-black">
                  Start My Upgrade Now
                </button>
              </div>
            </div>

            {/* Right side - Image */}
            <div className="w-[45%] h-full relative hidden md:block">
              <Image
                src="/Images/CTA_Image.jpeg"
                alt="Shopify Store Upgrade"
                layout="fill"
                objectFit="cover"
                className="absolute inset-0"
              />
            </div>
          </div>
        </DiagonalLines>
      </MaxWidthWrapper>
    </section>
  );
};

export default CTASection;
