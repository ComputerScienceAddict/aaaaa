"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import ChromaSpotlight from "./ChromaSpotlight";

function Card({
  bg = "bg-surface-alt",
  className = "",
  spotlightRadius = 260,
  children,
}: {
  bg?: string;
  className?: string;
  spotlightRadius?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative overflow-hidden rounded-[20px] sm:rounded-[28px] ${bg} ${className}`}
    >
      <ChromaSpotlight radius={spotlightRadius}>{children}</ChromaSpotlight>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="agents" className="bg-white px-3 sm:px-6 pb-3 sm:pb-6">
      <Card
        bg="bg-[#f5f5f7]"
        className="min-h-[500px] sm:min-h-[580px]"
        spotlightRadius={300}
      >
        <p className="text-graytext text-[15px] sm:text-[17px] font-semibold tracking-[.007em]">
          Lead engine
        </p>
        <h2 className="text-headline text-[40px] sm:text-[48px] md:text-[56px] font-semibold tracking-[-0.015em] leading-[1.08] mt-2 max-w-[680px]">
          Find leads. Close deals.
          <br />
          <span className="text-graytext">While you sleep.</span>
        </h2>
        <p className="text-subhead text-[14px] sm:text-[17px] mt-4 max-w-[500px] leading-[1.47]">
          Outreach, qualification, and follow up run on a schedule you set. The
          pipeline keeps moving even when you are in meetings.
        </p>
        <div className="flex items-center gap-3 mt-6">
          <Button href="/#process" variant="primary">
            Learn more
          </Button>
          <Button href="/#contact" variant="tertiary">
            Get started
          </Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-3 sm:gap-6 mt-3 sm:mt-6">
        <Card
          bg="bg-white"
          className="min-h-[480px] sm:min-h-[510px] border border-[#e8e8ed]"
          spotlightRadius={240}
        >
          <p className="text-graytext text-[15px] sm:text-[17px] font-semibold tracking-[.007em]">
            Marketing
          </p>
          <h2 className="text-headline text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.015em] leading-[1.08] mt-2">
            Campaigns that
            <br />
            run themselves.
          </h2>
          <p className="text-subhead text-[14px] sm:text-[17px] mt-3 max-w-[380px] leading-[1.47]">
            Sends shift based on what people open, click, and reply to. Less
            guessing, more of what already works.
          </p>
          <div className="mt-5">
            <Button href="/#process" variant="primary">
              Learn more
            </Button>
          </div>
        </Card>

        <Card
          bg="bg-[#f5f5f7]"
          className="min-h-[480px] sm:min-h-[510px]"
          spotlightRadius={240}
        >
          <p className="text-graytext text-[15px] sm:text-[17px] font-semibold tracking-[.007em]">
            Inbound
          </p>
          <h2 className="text-headline text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.015em] leading-[1.08] mt-2">
            Every lead gets
            <br />a reply. Instantly.
          </h2>
          <p className="text-subhead text-[14px] sm:text-[17px] mt-3 max-w-[380px] leading-[1.47]">
            Forms, chat, and email get a real answer in minutes. Hot leads land
            with the right person before they go cold.
          </p>
          <div className="mt-5">
            <Button href="/#process" variant="primary">
              Learn more
            </Button>
          </div>
        </Card>
      </div>

      <div
        id="automation"
        className="grid md:grid-cols-2 gap-3 sm:gap-6 mt-3 sm:mt-6"
      >
        <Card
          bg="bg-[#f5f5f7]"
          className="min-h-[480px] sm:min-h-[510px]"
          spotlightRadius={240}
        >
          <p className="text-graytext text-[15px] sm:text-[17px] font-semibold tracking-[.007em]">
            Follow up
          </p>
          <h2 className="text-headline text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.015em] leading-[1.08] mt-2">
            Persistent. Personal.
            <br />
            Automatic.
          </h2>
          <p className="text-subhead text-[14px] sm:text-[17px] mt-3 max-w-[380px] leading-[1.47]">
            Each lead gets nudges on your timeline. No sticky notes, no
            spreadsheet tabs, no I forgot to call them back.
          </p>
          <div className="mt-5">
            <Button href="/#process" variant="primary">
              Learn more
            </Button>
          </div>
        </Card>

        <Card
          bg="bg-white"
          className="min-h-[480px] sm:min-h-[510px] border border-[#e8e8ed]"
          spotlightRadius={240}
        >
          <p className="text-graytext text-[15px] sm:text-[17px] font-semibold tracking-[.007em]">
            Operations
          </p>
          <h2 className="text-headline text-[32px] sm:text-[40px] md:text-[48px] font-semibold tracking-[-0.015em] leading-[1.08] mt-2">
            Less busywork.
            <br />
            More growth.
          </h2>
          <p className="text-subhead text-[14px] sm:text-[17px] mt-3 max-w-[380px] leading-[1.47]">
            Reports, calendar blocks, and copy paste between tools can run in the
            background. Your team gets the boring stuff off their plate.
          </p>
          <div className="mt-5">
            <Button href="/#process" variant="primary">
              Learn more
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
