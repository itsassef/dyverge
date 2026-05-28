import { Shield, Split, ArrowRight } from "lucide-react";

/**
 * TASD PDF § “Why Dyverge” / boundary: platform vs decision layer.
 */
export default function BoundaryClarity() {
  return (
    <div className="max-w-4xl space-y-lg">
      <header>
        <div className="mb-2 flex items-center gap-2 text-primary">
          <Shield className="h-6 w-6" />
          <span className="text-xs font-bold uppercase tracking-widest">
            Step 2 · Boundary clarity
          </span>
        </div>
        <h1 className="mb-3 text-3xl font-bold text-primary">
          TASD platform vs Dyverge decision layer
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-on-surface-variant">
          The TASD blueprint delivers the LIMS and oncology-in-a-box technical backbone.
          Dyverge is the commercialisation and decision-to-result layer: it does not process
          samples or draft clinical reports — it turns platform signals into management action
          and value proof.
        </p>
      </header>

      <div className="grid gap-md md:grid-cols-2">
        <div className="rounded-xl border border-outline-variant bg-white p-md shadow-sm">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <Split className="h-5 w-5" />
            <h2 className="text-sm font-bold uppercase tracking-wide">
              TASD / CubiqAI / lab stack
            </h2>
          </div>
          <ul className="space-y-2 text-xs text-on-surface-variant">
            <li>Drafts report narratives; longitudinal comparison</li>
            <li>Supports pathologist review and workflow capture</li>
            <li>Clinical and operational outputs stay here</li>
          </ul>
        </div>
        <div className="rounded-xl border-l-4 border-l-primary bg-surface-container-low p-md">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">
            Dyverge (this demo)
          </h2>
          <ul className="space-y-2 text-xs text-on-surface">
            <li className="flex gap-2">
              <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              Prioritises what matters now — revenue, customer, operational risk
            </li>
            <li className="flex gap-2">
              <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              Frames routes: recover, prioritise, package, pilot, defer
            </li>
            <li className="flex gap-2">
              <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              Assigns owner (CEO, COO, Lab Manager, Commercial) and tracks outcomes
            </li>
          </ul>
        </div>
      </div>

      <section className="rounded-xl border border-outline-variant bg-white p-md">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-outline">
          Signal → trust → issue → route → owner → outcome → value brief
        </h3>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-on-surface-variant">
          <li>Signal enters from LIMS, AI, workflow, portal or Oncode Box</li>
          <li>Trust check — fresh, complete, sufficient to act?</li>
          <li>Issue / opportunity (delay, package, customer risk, weak pilot)</li>
          <li>Route framed (recover, prioritise, package, pilot, defer)</li>
          <li>Owner assigned · outcome monitored · value briefed</li>
        </ol>
        <p className="mt-4 text-xs italic text-on-surface-variant">
          The numbered items in the left navigation follow this journey — including embedded
          use cases (report recovery, value gap, OTKP priority, partner scorecard, pilot
          governance) — not separate products or logins.
        </p>
      </section>
    </div>
  );
}
