import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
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
      <label className="font-semibold text-white md:text-3xl text-xl">Gro Shopify</label>
    </Link>
  );
};
