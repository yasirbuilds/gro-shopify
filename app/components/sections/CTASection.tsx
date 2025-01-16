import ShinyCard from "../Cards/ShinyCard";
import MaxWidthWrapper from "../MaxWidthWrapper";

const CTASection = () => {
  return (
    <section>
      <MaxWidthWrapper className="flex flex-col py-20 justify-center items-center">
        <ShinyCard />
      </MaxWidthWrapper>
    </section>
  );
};

export default CTASection;
