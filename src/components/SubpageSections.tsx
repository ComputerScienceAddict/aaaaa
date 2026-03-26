import type { ReactNode } from "react";
import Button from "@/components/Button";

export function SubpageHero({
  eyebrow,
  title,
  lead,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="border-b border-border bg-white px-4 pb-9 pt-10 sm:px-6 sm:pb-14 sm:pt-16">
      <div className="mx-auto max-w-[980px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-graytext">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-[18ch] text-balance text-[31px] font-semibold leading-[1.12] tracking-[-0.026em] text-headline sm:max-w-none sm:text-[44px] md:text-[52px]">
          {title}
        </h1>
        <p className="mt-4 max-w-[640px] text-[16px] leading-[1.5] text-subhead sm:text-[17px] sm:leading-[1.47]">
          {lead}
        </p>
        {(primaryHref && primaryLabel) || (secondaryHref && secondaryLabel) ? (
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            {primaryHref && primaryLabel ? (
              <Button href={primaryHref} variant="primary" className="w-full sm:w-auto">
                {primaryLabel}
              </Button>
            ) : null}
            {secondaryHref && secondaryLabel ? (
              <Button href={secondaryHref} variant="tertiary" className="w-full sm:w-auto">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ContentBand({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`px-4 py-12 sm:px-6 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-[980px]">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-8 max-w-[640px] sm:mb-10">
      <h2 className="text-[26px] font-semibold leading-[1.14] tracking-[-0.02em] text-headline sm:text-[32px]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[16px] leading-[1.5] text-subhead sm:text-[17px] sm:leading-[1.47]">{subtitle}</p>
      ) : null}
    </header>
  );
}

export function CardGrid({
  children,
  columns = 2,
}: {
  children: ReactNode;
  columns?: 2 | 3;
}) {
  const cols =
    columns === 3
      ? "md:grid-cols-3"
      : "sm:grid-cols-2";
  return (
    <div className={`grid gap-4 sm:gap-6 ${cols}`}>{children}</div>
  );
}

export function InfoCard({
  title,
  children,
  muted = false,
}: {
  title: string;
  children: ReactNode;
  muted?: boolean;
}) {
  return (
    <article
      className={`rounded-[18px] p-5 sm:rounded-[24px] sm:p-8 ${
        muted
          ? "bg-surface-alt"
          : "border border-black/[0.06] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      }`}
    >
      <h3 className="text-[18px] font-semibold tracking-[-0.012em] text-headline sm:text-[19px]">
        {title}
      </h3>
      <div className="mt-3 text-[15px] leading-[1.55] text-subhead [&_ul]:mt-3 [&_ul]:space-y-2 [&_li]:pl-1">
        {children}
      </div>
    </article>
  );
}

export function FaqSection({
  title,
  items,
}: {
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <section className="border-t border-border bg-white px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[720px]">
        <h2 className="text-center text-[28px] font-semibold tracking-[-0.024em] text-headline sm:text-[32px]">
          {title}
        </h2>
        <div className="mt-8 space-y-3 sm:mt-10">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-[14px] border border-black/[0.08] bg-surface-alt px-4 py-1 transition-colors open:bg-white open:shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:rounded-[16px] sm:px-5"
            >
              <summary className="cursor-pointer list-none py-4 text-[15px] font-semibold tracking-[-0.01em] text-headline marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {item.q}
                  <span className="text-graytext transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="pb-4 text-[15px] leading-[1.55] text-subhead">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
