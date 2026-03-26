"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We sit with you and map what is broken, slow, or manual.",
  },
  {
    number: "02",
    title: "Design",
    description: "We sketch the flows, handoffs, and tools before we write code.",
  },
  {
    number: "03",
    title: "Deploy",
    description: "We build, test, and turn it on inside the stack you already use.",
  },
  {
    number: "04",
    title: "Optimize",
    description: "We watch the numbers and tighten things as we learn what sticks.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="bg-surface-alt py-16 sm:py-28">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="text-graytext text-[17px] font-semibold tracking-[.007em]">
            How It Works
          </p>
          <h2 className="mt-2 text-[34px] font-semibold leading-[1.1] tracking-[-0.024em] text-headline sm:text-[48px] md:text-[56px]">
            Simple to start.
            <br />
            <span className="text-graytext">Powerful to scale.</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className={`relative rounded-[18px] bg-white p-5 text-left shadow-[0_1px_3px_rgba(0,0,0,0.05)] sm:rounded-[20px] sm:p-6 lg:bg-transparent lg:p-0 lg:shadow-none ${
                i > 0 ? "lg:border-l lg:border-border lg:pl-6" : ""
              }`}
            >
              <p className="text-[42px] font-semibold leading-none tracking-[-0.02em] text-border sm:text-[56px]">
                {step.number}
              </p>
              <h3 className="text-[21px] font-semibold text-headline tracking-[.011em] mt-2">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[260px] text-[14px] leading-[1.5] text-graytext sm:max-w-[200px] lg:mx-0">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
