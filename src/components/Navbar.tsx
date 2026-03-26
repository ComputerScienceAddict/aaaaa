"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import BrandWordmark from "@/components/BrandWordmark";

const links = [
  { label: "Services", href: "/services" },
  { label: "Operations", href: "/operations" },
  { label: "Process", href: "/process" },
  { label: "Results", href: "/results" },
];

const navCtaPrimary =
  "font-semibold tracking-[-0.02em] text-white " +
  "bg-[linear-gradient(165deg,#2b95ff_0%,#0a7cff_22%,#0068df_55%,#0056c9_100%)] " +
  "shadow-[0_1px_0_0_rgba(255,255,255,0.2)_inset,0_1px_3px_rgba(0,60,160,0.28)] " +
  "transition-all duration-300 ease-out hover:bg-[linear-gradient(165deg,#47a3ff_0%,#1f8dff_25%,#0077ed_55%,#0060d0_100%)] " +
  "hover:shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_2px_10px_rgba(0,113,227,0.38)] active:scale-[0.97] active:brightness-[0.96]";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl backdrop-saturate-[180%] transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-[#d2d2d7] bg-[rgba(251,251,253,0.92)] shadow-[0_1px_0_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.06)]"
          : "border-[#d2d2d7]/60 bg-[rgba(251,251,253,0.8)] shadow-none"
      }`}
    >
      <div className="relative mx-auto h-[52px] max-w-[980px] px-4 sm:h-[44px] sm:px-6">
        <Link
          href="/"
          aria-label="Hooliworks, home"
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-md py-1 outline-none transition-[opacity,transform] duration-200 hover:opacity-[0.88] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#0071e3]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfbfd] sm:left-6"
        >
          <BrandWordmark variant="nav" />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-[44px] items-center justify-center md:flex">
          <div className="pointer-events-auto flex items-center gap-1 px-32">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-[12px] font-medium tracking-[-0.01em] text-[#424245] transition-colors duration-200 after:absolute after:inset-x-3 after:bottom-[6px] after:h-px after:origin-center after:scale-x-0 after:bg-headline after:transition-transform after:duration-200 hover:text-headline hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/#contact"
          className={`absolute right-6 top-1/2 z-20 hidden h-8 -translate-y-1/2 items-center rounded-full px-[18px] text-[12px] md:inline-flex ${navCtaPrimary}`}
        >
          Get started
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/[0.03] active:bg-black/[0.06] md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="flex h-[11px] w-[18px] flex-col justify-between">
            <span
              className={`block h-px w-full origin-center bg-headline transition-transform duration-300 ${
                open ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-full origin-center bg-headline transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-full origin-center bg-headline transition-transform duration-300 ${
                open ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden border-t border-[#d2d2d7] bg-[rgba(251,251,253,0.98)] md:hidden"
          >
            <div className="mx-auto flex max-w-[980px] flex-col gap-1 px-4 py-4">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3.5 py-3 text-[17px] font-medium text-[#424245] transition-colors hover:bg-black/[0.04] hover:text-headline active:bg-black/[0.06]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className={`mt-3 flex h-12 items-center justify-center rounded-full px-6 text-[17px] ${navCtaPrimary}`}
                >
                  Get started
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
