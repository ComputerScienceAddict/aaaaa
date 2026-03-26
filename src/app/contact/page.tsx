import type { Metadata } from "next";
import CTA from "@/components/CTA";
import {
  SubpageHero,
  ContentBand,
  SectionHeading,
  CardGrid,
  InfoCard,
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a strategy call and get a clear first plan based on your actual workflow.",
};

export default function ContactPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about your workflow
            <span className="text-graytext"> and what to fix first.</span>
          </>
        }
        lead="One short call. We ask about your funnel, tools, and where time is getting lost today. You leave with a clear first step and a realistic rollout path."
        secondaryHref="/process"
        secondaryLabel="View process"
      />

      <ContentBand className="bg-surface-alt">
        <SectionHeading
          title="What the first call is like"
          subtitle="About thirty minutes. No deck needed. We guide the conversation and keep it practical."
        />
        <CardGrid columns={3}>
          <InfoCard title="We cover">
            <ul className="list-disc space-y-2 pl-4">
              <li>Channels: inbound, outbound, or both</li>
              <li>CRM, email, chat, and scheduling tools</li>
              <li>Where deals stall or replies slow down</li>
              <li>Any compliance or brand constraints</li>
            </ul>
          </InfoCard>
          <InfoCard title="You get" muted>
            <ul className="list-disc space-y-2 pl-4">
              <li>Honest fit assessment</li>
              <li>A suggested first workflow scope</li>
              <li>Rough shape of timeline and involvement</li>
              <li>Clear next step if there is a match</li>
            </ul>
          </InfoCard>
          <InfoCard title="Optional prep">
            <p>
              If you have them handy, a simple export or screenshot of your
              current stages, a sample follow up thread, or a list of tools helps
              but we can also gather this live.
            </p>
          </InfoCard>
        </CardGrid>
      </ContentBand>

      <ContentBand className="bg-white">
        <SectionHeading
          title="Other ways to reach us"
          subtitle="Prefer email? We read every message and usually reply within one business day."
        />
        <p className="text-[17px] text-subhead">
          Write to{" "}
          <a
            href="mailto:hello@hooliworks.com"
            className="font-semibold text-link hover:text-link-hover"
          >
            hello@hooliworks.com
          </a>{" "}
          with your company name, site, and one sentence on what you would like
          to improve. We will reply with a few times to talk or follow up
          questions if email is enough.
        </p>
      </ContentBand>

      <CTA />
    </>
  );
}
