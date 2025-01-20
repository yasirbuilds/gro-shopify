import Image from "next/image";

const CTASection = () => {
  return (
    <section className="relative -top-56 container w-full md:w-[70%] mx-auto px-4">
      <div className="flex flex-col justify-center items-center md:w-full mx-auto">
        <div className="overflow-hidden rounded-xl md:h-96 h-full flex flex-col md:flex-row items-center bg-white w-full shadow-2xl border border-purple-500">
          <div className="md:w-[55%] p-8 space-y-6 z-10">
            <h2 className="text-4xl text-left md:text-5xl font-semibold bg-gradient-to-r from-[#8a569f] via-[#59569f] to-[#59569f] inline-block text-transparent bg-clip-text">
              Ready to Upgrade Your Shopify Store?
            </h2>
            <p className="text-lg text-black text-left">
              Transform your business with Gro Shopify Hydrogen. Faster, better,
              effortless.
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
          <div>
            {/* <Image src="/Image/cta_section.png"/> */}
            <Image
              src="/Images/cta_section.png"
              alt="Introducing-Gro-Hydrogen-Made-Simple"
              width={400}
              height={400}
              className="md:absolute bottom-0 right-0 md:h-fit md:w-fit h-[250px] w-[250px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
