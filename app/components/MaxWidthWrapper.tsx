import { ReactNode } from "react";

const MaxWidthWrapper = ({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <div
      className={`h-full mx-auto w-full max-w-screen-2xl md:px-20 px-4 md:py-12 py-7 text-white ${className}`}
    >
      {children}
    </div>
  );
};

export default MaxWidthWrapper;
