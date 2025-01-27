import MaxWidthWrapper from "../MaxWidthWrapper";

const CallCalendar = () => {
  return (
    <div id="call-to-action">
      <MaxWidthWrapper>
        <div className="text-center mb-8">
          <p className="uppercase text-purple-500 text-sm font-medium">
            Book a Call
          </p>
          <h2 className="md:text-4xl text-2xl my-2 font-semibold">
            Schedule Your Free Consultation
          </h2>
          <p className="capitalize text-gray-300">
            Pick a time that works for you, and let&rsquo;s discuss your needs.
          </p>
        </div>
        <iframe
          className="w-full h-full rounded-lg border-none"
          src="https://api.leadconnectorhq.com/widget/booking/QIXuxiA9JdCItWiXHggz"
          scrolling="no"
          id="QIXuxiA9JdCItWiXHggz_1737467896948"
        ></iframe>
      </MaxWidthWrapper>
    </div>
  );
};

export default CallCalendar;
