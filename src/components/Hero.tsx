"use client";

import { motion } from "framer-motion";
import BrandWordmark from "@/components/BrandWordmark";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-15%,rgba(0,113,227,0.09),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f5f5f7]/80 to-transparent sm:h-40"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[min(100dvh-44px,820px)] max-w-[1068px] flex-col items-center justify-center px-6 pb-16 pt-8 text-center sm:px-8 sm:pb-20 sm:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-5 sm:mb-7"
        >
          <BrandWordmark variant="hero" className="justify-center" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.06,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="max-w-[14ch] text-balance text-[40px] font-semibold leading-[1.02] tracking-[-0.038em] text-[#050506] sm:max-w-none sm:text-[56px] sm:tracking-[-0.034em] md:text-[68px] md:tracking-[-0.032em] lg:text-[80px] lg:tracking-[-0.03em]"
        >
          <span className="block">Your business,</span>
          <span className="mt-1 block bg-gradient-to-br from-[#1c1c20] via-[#4b4b52] to-[#2a2a30] bg-clip-text text-transparent sm:mt-1.5">
            on autopilot.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.14,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mx-auto mt-7 max-w-[22rem] text-pretty text-[17px] font-medium leading-[1.52] tracking-[-0.018em] text-[#4a4a52] sm:mt-9 sm:max-w-[26rem] sm:text-[19px] sm:leading-[1.48] md:max-w-[28rem] md:text-[20px]"
        >
          You sell. We keep the pipeline active behind you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.22,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12"
        >
          <Button href="/#contact" variant="primary" elevated>
            Get started
          </Button>
          <Button href="/#agents" variant="tertiary" elevated>
            Learn more
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
