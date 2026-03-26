import type { Metadata } from "next";
import HowItWorks from "@/components/HowItWorks";
import {
  SubpageHero,
  ContentBand,
  SectionHeading,
  CardGrid,
  InfoCard,
  FaqSection,
} from "@/components/SubpageSections";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How we go from discovery to launch with clear steps and practical decisions.",
};

const phases = [
  {
    title: "Discovery week 1 to week 2",
    body: (
      <>
        <p>
          We interview stakeholders, read your current playbooks, and trace a
          few real leads from first touch to close. The output is a short map of
          pain points, dependencies, and quick wins that can ship first.
        </p>
        <ul className="mt-3 list-disc pl-4">
          <li>Systems inventory and permission plan</li>
          <li>Definition of done for first release automations</li>
          <li>Risk notes (compliance, brand, data sensitivity)</li>
        </ul>
      </>
    ),
  },
  {
    title: "Design week 2 to week 3",
    body: (
      <>
        <p>
          Before code, you see flow diagrams: triggers, branches, owners, and
          fallback behavior. You approve copy, timing, and escalation paths so
          nothing surprises your team at launch.
        </p>
        <ul className="mt-3 list-disc pl-4">
          <li>Written spec per workflow with test scenarios</li>
          <li>Alignment with marketing, sales, and ops leads</li>
          <li>Staging plan and rollback approach</li>
        </ul>
      </>
    ),
  },
  {
    title: "Deploy week 3 to week 6",
    body: (
      <>
        <p>
          We build in your environment, run parallel tests where needed, and
          turn on traffic in controlled phases. You get a concise runbook with what
          runs when, how to pause, and who to ping if something looks off.
        </p>
        <ul className="mt-3 list-disc pl-4">
          <li>Shadow mode or limited cohort when appropriate</li>
          <li>Monitoring on key metrics (reply time, throughput, errors)</li>
          <li>Training pass for day to day operators</li>
        </ul>
      </>
    ),
  },
  {
    title: "Optimize ongoing",
    body: (
      <>
        <p>
          Real usage always teaches us something. We review metrics with you on
          a rhythm you choose, tighten copy and timing, and add branches as
          your offers or segments change.
        </p>
        <ul className="mt-3 list-disc pl-4">
          <li>Monthly or quarterly review options</li>
          <li>Backlog of improvements prioritized by impact</li>
          <li>Documentation updates when flows change</li>
        </ul>
      </>
    ),
  },
];

const faqs = [
  {
    q: "What do you need from us to start?",
    a: "Access to the tools we will integrate (or a sandbox), a point person who can approve messaging and routing, and roughly two working sessions in the first two weeks for discovery and design sign-off.",
  },
  {
    q: "Can we start small?",
    a: "Yes. Many teams begin with one high friction workflow, usually inbound response or follow up, then expand once the team trusts the pattern.",
  },
  {
    q: "How do you handle sensitive data?",
    a: "We scope data minimization up front, use least-privilege integrations where possible, and document what each automation reads or writes so security reviews stay straightforward.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Process"
        title="Clear process from first call to live system."
        lead="You always know what is being built, why it matters, and what comes next. No guesswork and no hidden process."
        primaryHref="/contact"
        primaryLabel="Start discovery"
        secondaryHref="/services"
        secondaryLabel="Explore services"
      />

      <ContentBand className="bg-surface-alt">
        <SectionHeading
          title="How the work moves"
          subtitle="Four phases that keep decisions clear and reduce risk while still shipping quickly."
        />
        <div className="space-y-4">
          {phases.map((phase, i) => (
            <InfoCard
              key={phase.title}
              title={`${i + 1}. ${phase.title}`}
              muted={i % 2 === 1}
            >
              {phase.body}
            </InfoCard>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/results" variant="primary">
            See results
          </Button>
          <Button href="/operations" variant="tertiary">
            Operations page
          </Button>
        </div>
      </ContentBand>

      <HowItWorks />

      <FaqSection title="Process questions" items={faqs} />
    </>
  );
}
