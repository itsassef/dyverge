"use client";

import { ArrowRight, ClipboardCheck, AlertTriangle, Settings2 } from "lucide-react";

const STEPS = [
  {
    id: "analysis",
    label: "Analysis",
    detail: "Trust-check incoming delay signals and classify by clinical/commercial impact.",
  },
  {
    id: "bottleneck",
    label: "Bottleneck",
    detail: "Identify reviewer capacity, data completeness gaps, and queue friction.",
  },
  {
    id: "options",
    label: "Options",
    detail: "Evaluate recover / prioritise / defer routes with explicit trade-offs.",
  },
  {
    id: "impact",
    label: "Impact",
    detail: "Estimate turnaround risk, customer impact, and revenue-at-risk changes.",
  },
  {
    id: "execute",
    label: "Execute",
    detail: "Assign owner, start action window, and commit monitoring checkpoints.",
  },
] as const;

export default function OpsSequenceSection() {
  return (
    <div className="space-y-lg">
      <header>
        <div className="mb-2 flex items-center gap-2 text-primary">
          <Settings2 className="h-5 w-5" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
            COO execution sequence
          </span>
        </div>
        <h1 className="mb-2 text-3xl font-bold text-primary">From signal to owner action</h1>
        <p className="max-w-3xl text-sm text-on-surface-variant">
          Operational progression used by the decision engine before value can be
          recovered or monetised. This sequence feeds steps 4–10 in the TASD journey.
        </p>
      </header>

      <div className="space-y-4">
        {STEPS.map((step, i) => (
          <div
            key={step.id}
            className="flex items-center gap-4 rounded-xl border border-outline-variant bg-white p-4"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container text-xs font-bold text-primary">
              {i + 1}
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-primary">{step.label}</p>
              <p className="text-xs text-on-surface-variant">{step.detail}</p>
            </div>
            {i < STEPS.length - 1 ? (
              <ArrowRight className="h-4 w-4 text-outline" />
            ) : (
              <ClipboardCheck className="h-4 w-4 text-secondary" />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-error/20 bg-error-container/20 p-5">
        <div className="mb-2 flex items-center gap-2 text-error">
          <AlertTriangle className="h-4 w-4" />
          <p className="text-xs font-bold uppercase tracking-wider">Operational guardrail</p>
        </div>
        <p className="text-sm text-on-surface-variant">
          No action should be auto-released. Decisions must remain owner-assigned and
          monitored, consistent with TASD’s audit-native and manual sign-off posture.
        </p>
      </div>
    </div>
  );
}

