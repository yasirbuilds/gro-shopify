import MaxWidthWrapper from "../MaxWidthWrapper";
import Image from "next/image";

const WhyUsSection = () => {
  return (
    <section id="why-us" className="pt-16 pb-10 overflow-hidden">
      <MaxWidthWrapper>
        <h2 className="md:text-[40px] text-3xl font-semibold text-center">
          Why Choose Gro?
        </h2>
        <div className="my-20 flex flex-col md:flex-row justify-between items-center">
          <div className="md:w-1/2" data-aos="fade-right">
            <h3 className="text-2xl font-semibold">
              Why Standard Shopify Templates May Be Holding You Back
            </h3>
            <p className="text-gray-300 my-5">
              Standard Shopify templates slow down websites, limit sales
              potential, and create poor user experiences. These limitations
              prevent businesses from reaching their true online selling
              potential.
            </p>
            <p className="text-gray-300">
              Shopify recognized these limitations and developed Hydrogen—a
              framework for creating faster, high-performance storefronts. But
              until now, Hydrogen has been complex and out of reach for most
              merchants.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center mt-12 md:mt-0" data-aos="fade-left">
          <div className="w-[350px] md:w-[500px]">
            <Image
              src="/Images/Stress.jpg"
              alt=""
              width={500}
              height={400}
              className="rounded-xl"
            />
            </div>
          </div>
        </div>
        <div className="flex flex-col-reverse md:flex-row justify-between items-center" data-aos="fade-left">
          <div className="md:w-1/2 flex justify-center mt-12 md:mt-0" data-aos="fade-right">
          <div className="w-[350px] md:w-[500px]">
            <Image
              src="/Images/Success.jpg"
              alt=""
              width={260}
              height={400}
              className="rounded-xl w-full"
            />
            </div>
          </div>
          <div className="md:w-1/2" data-aos="fade-left">
            <h3 className="text-2xl font-semibold">
              Introducing Gro Hydrogen Made Simple
            </h3>
            <p className="text-gray-300 my-5">
              Gro transforms Shopify&apos;s Hydrogen framework into an accessible
              solution. We eliminate technical barriers, offering faster
              storefronts without coding or upfront costs.
            </p>
            <p className="text-gray-300">
              Our solution provides optimized performance, lifetime warranty,
              free updates, and an easy-to-use drag-and-drop management system.
              Gro helps businesses grow by making advanced e-commerce technology
              simple and affordable.
            </p>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
};

export default WhyUsSection;
