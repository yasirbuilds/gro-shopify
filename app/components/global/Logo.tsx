import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  labelSize?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
}

export const Logo: React.FC<LogoProps> = ({ labelSize = "3xl" }) => {
  return (
    <Link href="/" className="flex items-center cursor-pointer">
      <div className="md:w-[40px] w-[40px]">
        <Image
          width={40}
          height={40}
          src="/Images/shopify.svg"
          alt="Gro Shopify"
        />
      </div>
      <span
        className={`font-semibold text-white md:text-${labelSize} text-xl`}
      >
        GRO Shopify
      </span>
    </Link>
  );
};
