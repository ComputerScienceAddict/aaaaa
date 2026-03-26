type BrandWordmarkProps = {
  variant: "nav" | "hero";
  className?: string;
};

/**
 * Optical lockup: first syllable heavy, second lighter. Tight tracking reads as a
 * single drawn wordmark, not two random words.
 */
export default function BrandWordmark({
  variant,
  className = "",
}: BrandWordmarkProps) {
  const shell =
    variant === "nav"
      ? "text-[15px] sm:text-[16px] lg:text-[17px]"
      : "text-[15px] sm:text-[17px] md:text-[18px]";

  return (
    <span
      className={`inline-flex select-none items-baseline whitespace-nowrap leading-none antialiased [text-rendering:geometricPrecision] ${shell} ${className}`}
    >
      <span className="font-semibold tracking-[-0.055em] text-[#08090a]">
        Hooli
      </span>
      <span className="font-medium tracking-[-0.038em] text-[#4e4e52]">
        works
      </span>
    </span>
  );
}
