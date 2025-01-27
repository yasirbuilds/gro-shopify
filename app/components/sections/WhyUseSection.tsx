import SkewCard from "../Cards/SkewCard";
import MaxWidthWrapper from "../MaxWidthWrapper";

const WhyUseSection = () => {
  return (
    <div id="why-us">
      <MaxWidthWrapper>
        <div className="flex flex-col items-center justify-center space-y-5 max-w-3xl mx-auto">
          <p className="uppercase text-purple-500 text-sm md:text-lg font-medium">
            Benefits
          </p>
          <h2 className="md:text-4xl text-3xl font-semibold text-center text-black">
            Why Use Hydrogen Store Fronts?
          </h2>
          <p className="capitalize text-black text-center text-base">
            Discover the impact Hydrogen Store Fronts have had on businesses
            that partnered with us by reviewing the case studies below. See the
            real, measurable difference Hydrogen makes for E-commerce
            businesses.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 mt-16 md:gap-6 gap-3 mx-auto">
          <SkewCard
            image="/Images/Rocket.png"
            title="Faster Websites"
            description="Upgrade to Shopify Hydrogen for lightning-fast storefronts, ensuring a seamless user experience that boosts engagement and satisfaction."
          />
          <SkewCard
            image="/Images/Chart.png"
            title="Higher Conversions"
            description="Better performance means more sales with faster load times, improved usability, and optimized designs tailored to your audience."
          />
          <SkewCard
            image="/Images/Shield.png"
            title="Lifetime Warranty"
            description="Technical issues covered for life—offering you peace of mind with no hidden costs or additional charges down the line."
          />
          <SkewCard
            image="/Images/Sync.png"
            title="Free Updates Forever"
            description="Always compatible with Shopify’s ecosystem, so you stay updated with the latest features without additional effort or expense."
          />
          <SkewCard
            image="/Images/Tools.png"
            title="No Developer Dependency"
            description="Drag-and-drop CMS for effortless management, empowering you to make changes without waiting for developer assistance."
          />
          <SkewCard
            image="/Images/Money.png"
            title="No Upfront Costs"
            description="Start growing without financial risk, allowing you to focus on scaling your business without worrying about initial expenses."
          />
        </div>

        {/* <div className="grid md:grid-cols-2 gap-12 my-8 md:my-20">
        <div data-aos="fade-right" className="flex flex-col space-y-6">
          <h3 className="text-2xl font-semibold text-black">
            Why Standard Shopify Templates May Be Holding You Back
          </h3>
          <p className="text-black">
            Standard Shopify templates slow down websites, limit sales
            potential, and create poor user experiences. These limitations
            prevent businesses from reaching their true online selling
            potential.
          </p>
          <p className="text-black">
            Shopify recognized these limitations and developed Hydrogen—a
            framework for creating faster, high-performance storefronts. But
            until now, Hydrogen has been complex and out of reach for most
            merchants.
          </p>
        </div>
        <div className="flex flex-col space-y-6" data-aos="fade-left">
          <h3 className="text-2xl font-semibold text-black">
            Introducing Gro Hydrogen Made Simple
          </h3>
          <p className="text-black">
            Gro transforms Shopify&apos;s Hydrogen framework into an accessible
            solution. We eliminate technical barriers, offering faster
            storefronts without coding or upfront costs.
          </p>
          <p className="text-black">
            Our solution provides optimized performance, lifetime warranty, free
            updates, and an easy-to-use drag-and-drop management system. Gro
            helps businesses grow by making advanced e-commerce technology
            simple and affordable.
          </p>
        </div>
      </div> */}
      </MaxWidthWrapper>
    </div>
  );
};

export default WhyUseSection;
