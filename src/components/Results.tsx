"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "10x", label: "More touches", sublabel: "Same headcount. More conversations." },
  { value: "80%", label: "Less grunt work", sublabel: "Sales and ops, not spreadsheets." },
  { value: "24/7", label: "Always on", sublabel: "Nights, weekends, holidays." },
  { value: "3x", label: "Typical payback", sublabel: "Inside the first ninety days." },
];

const quotes = [
  {
    text: "Before this, new leads sat in our inbox for hours. Now people hear back in minutes, and my team is no longer glued to follow-up tasks all day.",
    name: "Jordan Mitchell",
    role: "VP Ops",
    company: "Orbit Labs",
    initials: "JM",
    metric: "41% more meetings booked",
    timeframe: "in 8 weeks",
    accentFrom: "#0071e3",
    accentTo: "#34aadc",
  },
  {
    text: "I still run the sales process, but I am not manually sending the same reminders over and over. It feels like I got part of my week back.",
    name: "Elena Vásquez",
    role: "Founder",
    company: "North & Co. Digital",
    initials: "EV",
    metric: "11 hours saved per week",
    timeframe: "after month one",
    accentFrom: "#5856d6",
    accentTo: "#af52de",
  },
];

export default function Results() {
  return (
    <section
      id="results"
      className="bg-[#f5f5f7] py-16 sm:py-[96px]"
    >
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mx-auto mb-10 max-w-[540px] text-center sm:mb-14"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868b]">
            Results
          </p>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.1] tracking-[-0.028em] text-[#1d1d1f] sm:text-[44px] md:text-[52px]">
            The numbers speak.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.47] text-[#6e6e73]">
            What teams see once the busywork is off their plate.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="rounded-[20px] border border-black/[0.06] bg-white p-5 shadow-[0_2px_48px_-14px_rgba(0,0,0,0.12)] sm:rounded-[32px] sm:p-10 md:p-12"
        >
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4 lg:gap-y-0">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className={`relative rounded-[14px] bg-surface-alt px-2 py-4 text-center sm:rounded-[16px] sm:px-3 lg:bg-transparent lg:px-4 lg:py-0 ${
                  i > 0 ? "lg:border-l lg:border-[#e8e8ed]" : ""
                }`}
              >
                <p className="tabular-nums text-[36px] font-semibold leading-[0.92] tracking-[-0.05em] sm:text-[52px] md:text-[60px]">
                  <span className="bg-gradient-to-b from-[#0c0c0e] via-[#1d1d1f] to-[#424245] bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </p>
                <p className="mt-3 text-[15px] font-medium leading-tight tracking-[-0.01em] text-[#1d1d1f] sm:text-[16px]">
                  {stat.label}
                </p>
                <p className="mx-auto mt-2 max-w-[11.5rem] text-[12px] leading-[1.45] text-[#86868b] sm:text-[13px]">
                  {stat.sublabel}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 grid gap-5 border-t border-[#d2d2d7] pt-12 sm:mt-16 sm:gap-8 sm:pt-16 md:grid-cols-2">
          {quotes.map((q, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group relative m-0 overflow-hidden rounded-[20px] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_32px_-8px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] transition-shadow duration-500 hover:shadow-[0_2px_6px_rgba(0,0,0,0.06),0_16px_48px_-12px_rgba(0,0,0,0.12)] sm:rounded-[28px] sm:p-9"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-[0.07] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.12]"
                style={{
                  background: `radial-gradient(circle, ${q.accentFrom}, ${q.accentTo})`,
                }}
                aria-hidden
              />

              <svg
                viewBox="0 0 24 24"
                className="mb-4 h-7 w-7 sm:h-8 sm:w-8"
                aria-hidden
              >
                <path
                  d="M4.58 17.41c-.63-.95-.95-2.05-.95-3.37 0-1.52.42-2.94 1.27-4.26A9.04 9.04 0 0 1 8.4 6.34l.85 1.4a8.16 8.16 0 0 0-2.22 2.3c-.56.9-.88 1.75-.96 2.55.2-.06.44-.09.7-.09.78 0 1.42.26 1.93.78.5.52.76 1.17.76 1.96 0 .82-.27 1.5-.82 2.03-.55.53-1.23.8-2.04.8-.96 0-1.73-.36-2.02-1.66zm7.04 0c-.63-.95-.95-2.05-.95-3.37 0-1.52.42-2.94 1.27-4.26a9.04 9.04 0 0 1 3.5-3.44l.85 1.4a8.16 8.16 0 0 0-2.22 2.3c-.56.9-.88 1.75-.96 2.55.2-.06.44-.09.7-.09.78 0 1.42.26 1.93.78.5.52.76 1.17.76 1.96 0 .82-.27 1.5-.82 2.03-.55.53-1.23.8-2.04.8-.96 0-1.73-.36-2.02-1.66z"
                  fill={q.accentFrom}
                  opacity="0.35"
                />
              </svg>

              <p className="relative text-[16px] font-[450] italic leading-[1.58] tracking-[-0.01em] text-[#1d1d1f] sm:text-[19px] sm:leading-[1.55]">
                &ldquo;{q.text}&rdquo;
              </p>

              <div
                className="relative mt-5 inline-flex items-center rounded-full border border-black/[0.07] bg-black/[0.02] px-3 py-1.5 text-[12px] font-medium tracking-[-0.005em] text-[#3a3a42] sm:text-[13px]"
                aria-label={`Outcome: ${q.metric} ${q.timeframe}`}
              >
                <span className="font-semibold text-[#1d1d1f]">{q.metric}</span>
                <span className="mx-1 text-[#9a9aa1]">•</span>
                <span>{q.timeframe}</span>
              </div>

              <footer className="relative mt-7 flex items-center gap-3.5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tracking-[-0.01em] text-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
                  style={{
                    background: `linear-gradient(135deg, ${q.accentFrom}, ${q.accentTo})`,
                  }}
                >
                  {q.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold leading-tight tracking-[-0.01em] text-[#1d1d1f] sm:text-[15px]">
                    {q.name}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] leading-tight text-[#86868b] sm:text-[13px]">
                    {q.role} · {q.company}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
