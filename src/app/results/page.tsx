import type { Metadata } from "next";
import Results from "@/components/Results";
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
  title: "Results",
  description:
    "How we track progress and what teams usually see after automation is live.",
};

const pillars = [
  {
    title: "Speed where it matters",
    copy:
      "First reply time, follow up consistency, and campaign reaction speed. Small gains here compound because fewer opportunities go cold.",
  },
  {
    title: "Capacity without hiring first",
    copy:
      "Touches per rep, qualified conversations per week, and clean handoffs. The goal is meaningful activity your team can sustain.",
  },
  {
    title: "Trust in the system",
    copy:
      "Fewer manual errors, clearer logs, and predictable behavior when volume spikes. Ops and leadership sleep better when exceptions are visible and pausable.",
  },
];

const snapshots = [
  {
    company: "B2B services, 40 employees",
    context:
      "Inbound form volume spiked after a product launch. Replies were inconsistent and routing depended on who saw Slack first.",
    outcome:
      "Automated first response, CRM ownership rules, and alerting. Meetings from inbound rose while the team spent less time triaging.",
    metrics: "Faster median first reply, higher meeting conversion from form fills",
  },
  {
    company: "SaaS, sales led motion",
    context:
      "Reps were strong on demos but weak on consistent on brand follow up. Too much process lived in personal drafts and sticky notes.",
    outcome:
      "Sequences tied to stage and intent, with stop rules on reply. Pipeline stayed warmer with less manual retyping between tools.",
    metrics: "More touches per opportunity, less time in email templates",
  },
];

const faqs = [
  {
    q: "Do you guarantee specific percentages?",
    a: "We do not promise fixed lifts. Your market, offer, and baseline matter too much. We do commit to clear measurement plans and honest readouts so you can judge impact in your context.",
  },
  {
    q: "What metrics do you track first?",
    a: "Usually leading indicators: time to first response, follow up completion rate, meeting or demo booking rate, and hours saved on repetitive tasks. Revenue metrics follow once those stabilize.",
  },
  {
    q: "How soon can we see movement?",
    a: "Operational relief often shows in days or weeks once a workflow is live. Pipeline and revenue effects typically need enough volume and a full sales cycle to interpret fairly.",
  },
];

export default function ResultsPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Results"
        title={
          <>
            Results you can explain
            <span className="text-graytext"> in plain language.</span>
          </>
        }
        lead="We focus on numbers that reflect daily reality. Response speed, throughput, and time returned to your team."
        primaryHref="/contact"
        primaryLabel="Talk about your baseline"
        secondaryHref="/process"
        secondaryLabel="Our process"
      />

      <ContentBand className="bg-surface-alt">
        <SectionHeading
          title="How we measure success"
          subtitle="Every build starts with a small set of agreed metrics. This keeps reviews practical and avoids vanity reporting."
        />
        <CardGrid columns={3}>
          {pillars.map((p, i) => (
            <InfoCard key={p.title} title={p.title} muted={i === 1}>
              <p>{p.copy}</p>
            </InfoCard>
          ))}
        </CardGrid>
      </ContentBand>

      <ContentBand className="bg-white">
        <SectionHeading
          title="Example outcomes"
          subtitle="These examples reflect common patterns. Exact numbers depend on your funnel, traffic, and what gets automated first."
        />
        <div className="space-y-4">
          {snapshots.map((s) => (
            <InfoCard key={s.company} title={s.company}>
              <p className="font-medium text-headline">Situation</p>
              <p className="mt-1">{s.context}</p>
              <p className="mt-4 font-medium text-headline">What changed</p>
              <p className="mt-1">{s.outcome}</p>
              <p className="mt-4 text-[14px] text-graytext">{s.metrics}</p>
            </InfoCard>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/services" variant="tertiary">
            Back to services
          </Button>
        </div>
      </ContentBand>

      <Results />

      <FaqSection title="Results questions" items={faqs} />
    </>
  );
}
