import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  labelSize?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
}

export const Logo: React.FC<LogoProps> = ({ labelSize = "3xl" }) => {
  return (
    <Link href="/" className="flex items-center">
      <div className="md:w-[50px] w-[45px]">
        <Image
          width={50}
          height={50}
          src="/Images/shopify.png"
          alt="Gro Shopify"
        />
      </div>
      <label
        className={`font-semibold text-white md:text-${labelSize} text-xl`}
      >
        Gro Shopify
      </label>
    </Link>
  );
};
