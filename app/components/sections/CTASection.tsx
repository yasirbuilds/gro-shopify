import Image from "next/image";
import Link from "next/link";

const CTASection = () => {
  return (
    <section className="relative -top-56 container w-full md:w-[70%] mx-auto px-4" id="free-audit">
      <div className="flex flex-col justify-center items-center md:w-full mx-auto">
        <div className="overflow-hidden rounded-xl md:h-96 h-full flex flex-col md:flex-row items-center bg-white w-full shadow-2xl border border-purple-500">
          <div className="md:w-[55%] p-8 space-y-6 z-10">
            <h2 className="text-4xl text-left md:text-5xl font-semibold bg-gradient-to-r from-[#8a569f] via-[#59569f] to-[#59569f] inline-block text-transparent bg-clip-text !leading-[1.2]">
              Get a Free A.I Audit of your store!
            </h2>
            <p className="text-lg text-black text-left">
              Not sure about the Gro Upgrade? Share your store to get a FREE detailed anaylsis from our Gro e-commerce expert A.I within 24 hours.
            </p>

            <div className="flex flex-col md:flex-row items-start gap-5">
              <Link href="#free-audit">
                <button className="px-7 py-2.5 w-full md:w-64 rounded-md bg-bigo hover:scale-105 duration-300 transition transform">
                  Claim Offer
                </button>
              </Link>
              <Link href="#call-to-action">
                <button className="px-7 py-2.5 w-full md:w-64 rounded-md border-[1px] border-purple-700 hover:scale-105 duration-300 transition transform text-black">
                  Book a Call
                </button>
              </Link>
            </div>
          </div>
          <div>
            <Image
              src="/Images/cta_section_girl.png"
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
