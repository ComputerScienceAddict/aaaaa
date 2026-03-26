"use client";

import { motion } from "framer-motion";
import Button from "./Button";

export default function CTA() {
  return (
    <section id="contact" className="bg-surface-alt py-20 sm:py-28">
      <div className="max-w-[980px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="text-headline text-[40px] sm:text-[48px] md:text-[56px] font-semibold tracking-[-0.015em] leading-[1.07]">
            Want to see if this fits?
          </h2>
          <p className="text-subhead text-[17px] sm:text-[21px] mt-4 max-w-[540px] mx-auto leading-[1.381]">
            Book a short call. We will look at your funnel and tell you what we
            would wire up first. No pitch deck.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="mailto:hello@hooliworks.com" variant="primary" elevated>
            Book a Strategy Call
          </Button>
          <Button href="/#agents" variant="tertiary" elevated>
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
