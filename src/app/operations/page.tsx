import type { Metadata } from "next";
import Button from "@/components/Button";
import {
  SubpageHero,
  ContentBand,
  SectionHeading
} from "@/components/SubpageSections";

export const metadata: Metadata = {
  title: "Operations",
  description:
    "Workflow automation, reporting, and handoffs that keep ops, sales, and success aligned.",
};

export default function OperationsPage() {
  return (
    <>
      <SubpageHero
        eyebrow="Operations"
        title="Run your operations with less manual overhead."
        lead="This page is about the systems behind revenue. Clean data, clear ownership, and reliable reporting that your team can trust every week."
        primaryHref="/contact"
        primaryLabel="Discuss your stack"
        secondaryHref="/process"
        secondaryLabel="See process"
      />

      <ContentBand className="bg-surface-alt pb-8 sm:pb-12">
        <SectionHeading
          title="What this looks like in real life"
          subtitle="Simple examples of work your team should not be doing by hand."
        />
        <div className="grid gap-4 md:grid-cols-12">
          <article className="rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:col-span-7 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-graytext">
              Before
            </p>
            <h3 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-headline sm:text-[30px]">
              The team is busy, but the system is fragile.
            </h3>
            <ul className="mt-5 space-y-2 text-[16px] leading-[1.5] text-subhead">
              <li>Deals move stages, but owners are updated late.</li>
              <li>Leadership asks for numbers and someone exports CSVs by hand.</li>
              <li>Handoffs rely on memory and Slack pings.</li>
            </ul>
          </article>

          <article className="rounded-[24px] bg-[#0b162d] p-7 text-white shadow-[0_8px_40px_-18px_rgba(8,22,44,0.85)] md:col-span-5 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9cb6e9]">
              After
            </p>
            <h3 className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[30px]">
              Workflows run quietly in the background.
            </h3>
            <ul className="mt-5 space-y-2 text-[16px] leading-[1.5] text-[#d8e3fb]">
              <li>Stage changes trigger tasks, alerts, and field updates.</li>
              <li>Weekly summaries go out automatically with one definition.</li>
              <li>Handoffs include timeline, risks, and next actions by default.</li>
            </ul>
          </article>
        </div>
      </ContentBand>

      <ContentBand className="bg-white">
        <SectionHeading
          title="Three systems we usually install first"
          subtitle="These are the foundation pieces that remove friction fastest for most teams."
        />
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          <article className="rounded-[20px] border border-black/[0.06] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:rounded-[24px] sm:p-8">
            <p className="text-[12px] font-semibold tracking-[0.01em] text-link">
              01 · Trigger layer
            </p>
            <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.015em] text-headline">
              Cross-tool orchestration
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-subhead">
              One action in your CRM can fire updates across task manager, chat,
              calendar, and reporting. No one has to babysit the process.
            </p>
          </article>
          <article className="rounded-[20px] bg-surface-alt p-7 sm:rounded-[24px] sm:p-8">
            <p className="text-[12px] font-semibold tracking-[0.01em] text-link">
              02 · Visibility layer
            </p>
            <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.015em] text-headline">
              Reporting people open
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-subhead">
              Automated summaries with consistent definitions, delivered on
              schedule. Less debate, faster decisions.
            </p>
          </article>
          <article className="rounded-[20px] border border-black/[0.06] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:rounded-[24px] sm:p-8">
            <p className="text-[12px] font-semibold tracking-[0.01em] text-link">
              03 · Ownership layer
            </p>
            <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.015em] text-headline">
              Handoffs that do not drop
            </h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-subhead">
              Every handoff comes with context, owner, due date, and escalation
              path so customer experience does not depend on luck.
            </p>
          </article>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6">
          <article className="rounded-[20px] border border-black/[0.06] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:rounded-[24px] sm:p-8">
            <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-headline">
              30 / 60 / 90 day expectation
            </h3>
            <ul className="mt-4 space-y-2 text-[15px] leading-[1.55] text-subhead">
              <li><span className="font-semibold text-headline">Day 30:</span> first critical workflow live.</li>
              <li><span className="font-semibold text-headline">Day 60:</span> reporting and handoff consistency improves.</li>
              <li><span className="font-semibold text-headline">Day 90:</span> optimization based on real usage data.</li>
            </ul>
          </article>
          <article className="rounded-[20px] bg-surface-alt p-7 sm:rounded-[24px] sm:p-8">
            <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-headline">
              If you are feeling this, you are ready
            </h3>
            <p>
              Your team has good people and clear goals, but too much progress
              still depends on manual follow-through. That is exactly where ops
              automation creates breathing room.
            </p>
          </article>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/services" variant="primary">
            Full services overview
          </Button>
          <Button href="/results" variant="tertiary">
            Results framing
          </Button>
        </div>
      </ContentBand>

      <ContentBand className="border-t border-border bg-surface-alt">
        <div className="rounded-[24px] border border-black/[0.06] bg-white p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:rounded-[28px] sm:p-10 md:p-12">
          <h2 className="text-[28px] font-semibold tracking-[-0.024em] text-headline sm:text-[32px]">
            What good looks like at launch
          </h2>
          <ul className="mt-6 space-y-3 text-[17px] leading-[1.5] text-subhead">
            <li className="flex gap-3">
              <span className="font-semibold text-headline">•</span>
              <span>
                A written runbook for each workflow: trigger, steps, owners,
                pause, and resume.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-headline">•</span>
              <span>
                Monitoring on failures and edge cases, with a clear escalation
                path, not silent breakage.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-headline">•</span>
              <span>
                Training for whoever operates the stack day to day, in language
                they already use.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold text-headline">•</span>
              <span>
                A clearly named owner on your side for each live workflow, so
                decisions do not stall in committee.
              </span>
            </li>
          </ul>
        </div>
      </ContentBand>

      <section className="border-t border-border bg-white px-6 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[980px] gap-6 md:grid-cols-2">
          <article className="rounded-[20px] border border-black/[0.08] bg-surface-alt p-6 sm:rounded-[24px] sm:p-7">
            <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-headline">
              Is this RPA or integrations?
            </h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-subhead">
              Mostly API based integrations. We only use browser automation when
              a system does not provide safe APIs, and we flag that risk up
              front.
            </p>
          </article>
          <article className="rounded-[20px] border border-black/[0.08] bg-surface-alt p-6 sm:rounded-[24px] sm:p-7">
            <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-headline">
              What if our stack is unusual?
            </h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-subhead">
              We map connector paths early and propose a practical bridge where
              native integrations are missing.
            </p>
          </article>
          <article className="rounded-[20px] border border-black/[0.08] bg-surface-alt p-6 sm:rounded-[24px] sm:p-7">
            <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-headline">
              How do we avoid automating bad process?
            </h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-subhead">
              We start with high friction workflows and test with real volume
              before scaling. If the process is broken, we fix that first.
            </p>
          </article>
          <article className="rounded-[20px] border border-black/[0.08] bg-surface-alt p-6 sm:rounded-[24px] sm:p-7">
            <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-headline">
              Want a tailored rollout plan?
            </h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-subhead">
              We can sketch one from your current stack and bottlenecks in a
              short call.
            </p>
            <div className="mt-4">
              <Button href="/contact" variant="primary">
                Book strategy call
              </Button>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
