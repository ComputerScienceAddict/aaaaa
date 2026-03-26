"use client";

import { motion } from "framer-motion";
import Button from "./Button";

export default function CTA() {
  return (
    <section id="contact" className="bg-surface-alt py-16 sm:py-28">
      <div className="mx-auto max-w-[980px] px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="text-headline text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[48px] md:text-[56px]">
            Want to see if this fits?
          </h2>
          <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-[1.5] text-subhead sm:text-[21px] sm:leading-[1.381]">
            Book a short call. We will look at your funnel and tell you what we
            would wire up first. No pitch deck.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <Button href="mailto:hello@hooliworks.com" variant="primary" elevated className="w-full sm:w-auto">
            Book a Strategy Call
          </Button>
          <Button href="/#agents" variant="tertiary" elevated className="w-full sm:w-auto">
            See what we build
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-[12px] text-graytext mt-5"
        >
          No commitment required.
        </motion.p>
      </div>
    </section>
  );
}
