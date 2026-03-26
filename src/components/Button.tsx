import Link from "next/link";
import { type ComponentProps } from "react";

type Variant = "primary" | "tertiary";

const base =
  "inline-flex items-center justify-center font-semibold tracking-[-0.02em] rounded-full cursor-pointer whitespace-nowrap select-none transition-all duration-300 ease-out";

const sizes = {
  elevated:
    "h-[46px] px-[22px] text-[16px] min-w-[28px] sm:h-[44px] sm:px-[24px] sm:text-[17px]",
  default: "h-[42px] px-[18px] text-[14px] min-w-[28px] sm:h-[38px] sm:px-[19px]",
};

const variants: Record<Variant, string> = {
  primary:
    "relative text-white shadow-[0_1px_0_0_rgba(255,255,255,0.22)_inset,0_2px_4px_rgba(0,60,160,0.25),0_12px_32px_-8px_rgba(0,113,227,0.55)] " +
    "bg-[linear-gradient(165deg,#2b95ff_0%,#0a7cff_22%,#0068df_55%,#0056c9_100%)] " +
    "hover:shadow-[0_1px_0_0_rgba(255,255,255,0.28)_inset,0_4px_12px_rgba(0,70,180,0.35),0_18px_40px_-6px_rgba(0,113,227,0.62)] " +
    "hover:bg-[linear-gradient(165deg,#47a3ff_0%,#1f8dff_25%,#0077ed_55%,#0060d0_100%)] " +
    "active:scale-[0.97] active:shadow-[0_1px_2px_rgba(0,60,160,0.3)] active:brightness-[0.96]",
  tertiary:
    "bg-white/95 text-[#005eb8] ring-[1.5px] ring-[#0071e3]/45 " +
    "shadow-[0_1px_2px_rgba(0,0,0,0.05),0_0_0_1px_rgba(255,255,255,0.8)_inset] " +
    "backdrop-blur-[2px] " +
    "hover:bg-[linear-gradient(165deg,#0a84ff_0%,#0071e3_45%,#0062cc_100%)] hover:text-white hover:ring-[#0060c9] " +
    "hover:shadow-[0_2px_8px_rgba(0,113,227,0.35),0_1px_0_0_rgba(255,255,255,0.2)_inset] " +
    "active:scale-[0.97] active:brightness-95",
};

function isInternalHref(href: string | undefined): href is string {
  return Boolean(href?.startsWith("/") && !href.startsWith("//"));
}

interface ButtonProps extends Omit<ComponentProps<"a">, "href"> {
  href?: string;
  variant?: Variant;
  elevated?: boolean;
}

export default function Button({
  variant = "primary",
  elevated = false,
  className = "",
  children,
  href,
  ...props
}: ButtonProps) {
  const size = elevated ? sizes.elevated : sizes.default;
  const merged = `${base} ${size} ${variants[variant]} ${className}`;

  if (href && isInternalHref(href)) {
    return (
      <Link href={href} className={merged}>
        {children}
      </Link>
    );
  }

  return (
    <a className={merged} href={href} {...props}>
      {children}
    </a>
  );
}
