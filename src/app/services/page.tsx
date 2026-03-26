import type { Metadata } from "next";
import Services from "@/components/Services";
import {
  SubpageHero,
  ContentBand,
  SectionHeading,
  CardGrid,
  InfoCard,
  FaqSection,
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Lead engine, marketing, inbound, follow up, and operations automation with clear scope and practical outcomes.",
};

const faqs = [
  {
    q: "Do we have to replace our CRM or email tool?",
    a: "No. We design around the systems you already pay for. Most work is wiring, triggers, and guardrails so your team keeps the same daily tools with less manual copying between them.",
  },
  {
    q: "How long until something is live?",
    a: "Most teams see the first useful workflow live in a few weeks. It depends on system access, approvals, and how many tools are part of the flow.",
  },
  {
    q: "Who maintains it after launch?",
    a: "We document every automation, hand you runbooks, and stay available for changes as your offers, team, or stack evolve. You are never left guessing what a workflow does or why it fired.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Services"
        title={
          <>
            Built for the way your team works
            <span className="text-graytext"> not for a template.</span>
          </>
        }
        lead="We help you run outreach, inbound response, follow up, and internal handoffs with less manual effort. Your team can spend more time with customers and less time managing busywork."
        primaryHref="/contact"
        primaryLabel="Book a call"
        secondaryHref="/process"
        secondaryLabel="How we work"
      />

      <ContentBand className="bg-surface-alt">
        <SectionHeading
          title="What we build with you"
          subtitle="Each setup is custom, but the goal is always simple. Faster response, cleaner handoffs, and less repetitive admin work."
        />
        <CardGrid columns={3}>
          <InfoCard title="Lead engine & sequences">
            <p>
              Outreach and qualification flows that match your voice and your
              sales process. You get consistency without sounding robotic.
            </p>
            <ul className="list-disc pl-4">
              <li>Message timing based on lead stage</li>
              <li>Automatic stop rules when someone replies</li>
              <li>Clear context for the closer taking over</li>
            </ul>
          </InfoCard>
          <InfoCard title="Marketing & inbound" muted>
            <p>
              Campaign logic that responds to real behavior, plus fast replies
              to forms, chat, and email so interest does not fade.
            </p>
            <ul className="list-disc pl-4">
              <li>Branching based on opens and replies</li>
              <li>Priority alerts for high intent leads</li>
              <li>Routing to the right owner every time</li>
            </ul>
          </InfoCard>
          <InfoCard title="Operations layer">
            <p>
              The behind the scenes system that keeps data clean and teams in
              sync across CRM, calendar, and internal updates.
            </p>
            <ul className="list-disc pl-4">
              <li>Less copy and paste between tools</li>
              <li>Shared context for sales and success</li>
              <li>Logs when you need to trace what happened</li>
            </ul>
          </InfoCard>
        </CardGrid>
      </ContentBand>

      <ContentBand className="bg-white">
        <SectionHeading
          title="Who this helps most"
          subtitle="If your team has strong people but too much repeat work, this is where we can create real relief."
        />
        <CardGrid>
          <InfoCard title="Small teams wearing many hats">
            <p>
              You are doing sales, messaging, and admin in the same week. We
              remove the loops that steal your focus from customer work.
            </p>
          </InfoCard>
          <InfoCard title="Growing teams scaling process" muted>
            <p>
              As teams grow, quality often becomes uneven. We standardize key
              touch points so customer experience stays strong at scale.
            </p>
          </InfoCard>
        </CardGrid>
      </ContentBand>

      <Services />

      <FaqSection title="Common questions" items={faqs} />
    </>
  );
}
