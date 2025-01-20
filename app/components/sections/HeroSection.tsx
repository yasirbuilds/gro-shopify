import Link from "next/link";
import SkewCard from "../Cards/SkewCard";
import MaxWidthWrapper from "../MaxWidthWrapper";

const HeroSection = () => {
  return (
    <section>
      <MaxWidthWrapper>
        <div
          className="flex flex-col min-h-screen justify-center items-center"
          data-aos="zoom-in"
        >
          <h1 className="md:text-6xl text-3xl md:w-7/12 mx-auto text-center uppercase font-bold md:!leading-[70px]">
            Ready to Grow Your{" "}
            <span className="bg-gradient-to-r from-[#8a569f] via-[#59569f] to-[#59569f] text-transparent bg-clip-text">
              {" "}
              Shopify Store?
            </span>
          </h1>
          <p className="text-zinc-300 md:w-8/12 mx-auto text-center mt-7 font-medium md:text-lg">
            Double Your Conversions with Gro Shopify Hydrogen. Unlock Shopify
            Plus-level benefits on a Shopify Basic plan with faster loading
            times, better user experiences, and improved sales—no coding or
            upfront costs.
          </p>

          <div className="flex items-center justify-center gap-5 -mb-20 pt-16">
            <button className="px-2 py-2.5 md:w-56 rounded-md bg-bigo hover:scale-105 duration-300 transition transform">
              Upgrade My Store Today
            </button>
            <Link href="#why-us">
              <button className="px-2 py-2.5 md:w-56 rounded-md border-[1px] border-purple-700 hover:scale-105 duration-300 transition transform">
                Learn How It Works
              </button>
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
      <MaxWidthWrapper>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 mt-16 md:gap-16 gap-8 md:w-10/12 mx-auto">
          <SkewCard
            image="/Images/Rocket.png"
            title="Faster Websites"
            description="Upgrade to Shopify Hydrogen for lightning-faststorefronts."
          />

          <SkewCard
            image="/Images/Chart.png"
            title="Higher Conversions"
            description="Better performance means more sales."
          />
          <SkewCard
            image="/Images/Shield.png"
            title="Lifetime Warranty"
            description="Technical issues covered for life—no hidden costs."
          />
          <SkewCard
            image="/Images/Sync.png"
            title="Free Updates Forever"
            description="Always compatible with Shopify’s ecosystem."
          />
          <SkewCard
            image="/Images/Tools.png"
            title="No Developer Dependency"
            description="Drag-and-drop CMS for effortless management."
          />
          <SkewCard
            image="/Images/Money.png"
            title="No Upfront Costs"
            description="Start growing without financial risk."
          />
        </div>
      </MaxWidthWrapper>
    </section>
  );
};

export default HeroSection;
