import Image from "next/image";
import MaxWidthWrapper from "../MaxWidthWrapper";

const CaseStudies = () => {
  return (
    <MaxWidthWrapper>
      {" "}
      <div className="flex flex-col items-center justify-center space-y-5 max-w-3xl mx-auto">
        <p className="uppercase text-purple-500 text-sm md:text-lg font-medium">
          Case Studies
        </p>
        <h2 className="md:text-4xl text-3xl font-semibold text-center">
          Remarkable Results in Just 2 Months!
        </h2>
        <p className="capitalize text-gray-300 text-center text-base">
          Discover the impact Hydrogen Store Fronts have had on businesses that
          partnered with us by reviewing the case studies below. See the real,
          measurable difference Hydrogen makes for E-commerce businesses.
        </p>
      </div>
      <div className="grid md:grid-cols-2 mt-16 gap-y-8 md:gap-y-0">
        <div>
          <h4 className="text-left text-2xl font-normal md:border-b pb-3">
            Total Sales <span className="text-sm"> (comparison)</span>
          </h4>
          <div className="grid md:grid-cols-2 gap-4 md:mr-4 pt-7">
            <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-start">
              <h3 className="text-black text-center text-2xl font-bold mb-7">
                Online Store
              </h3>
              <Image
                src={"/Images/store__1.png"}
                alt="Online Store"
                height={600}
                width={500}
                className="rounded-xl shadow-md"
              />
            </div>
            <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-start">
              <h3 className="text-black text-center text-2xl font-bold mb-7">
                Hydrogen Store
              </h3>
              <Image
                src={"/Images/store__2.png"}
                alt="Online Store"
                height={600}
                width={500}
                className="rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-left text-2xl font-normal md:border-b md:border-l pb-3 md:pl-4">
            Conversion Rate <span className="text-sm"> (comparison)</span>
          </h4>
          <div className="grid md:grid-cols-2 gap-4 min-h-[447px] md:pl-4 md:border-l pt-7">
            <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-start">
              <h3 className="text-black text-center text-2xl font-bold mb-7">
                Online Store
              </h3>
              <Image
                src={"/Images/conversion_1.png"}
                alt="conversions"
                height={600}
                width={400}
                className="rounded-xl shadow-md"
              />
            </div>
            <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-start">
              <h3 className="text-black text-center text-2xl font-bold mb-7">
                Hydrogen Store
              </h3>
              <Image
                src={"/Images/conversion_2.png"}
                alt="conversions"
                height={600}
                width={400}
                className="rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center mt-24">
        {" "}
        <h3 className="text-white text-center text-3xl font-bold mb-7">
          Hydrogen Store
        </h3>
        <div className="">
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <Image
              src={"/Images/hydrogen_1.jpeg"}
              alt="Online Store"
              height={700}
              width={600}
              className="rounded-xl shadow-md h-full"
            />
            <Image
              src={"/Images/hydrogen_2.png"}
              alt="Online Store"
              height={700}
              width={600}
              className="rounded-xl shadow-md h-full"
            />
            <Image
              src={"/Images/hydrogen_3.png"}
              alt="Online Store"
              height={700}
              width={600}
              className="rounded-xl shadow-md h-full"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <Image
              src={"/Images/sales_1.png"}
              alt="Online Store"
              height={700}
              width={600}
              className="rounded-xl shadow-md w-full h-full"
            />
            <Image
              src={"/Images/sale_2.png"}
              alt="Online Store"
              height={700}
              width={600}
              className="rounded-xl shadow-md h-full w-full"
            />
          </div>
        </div>
      </div>
    </MaxWidthWrapper>
  );
};

export default CaseStudies;
