"use client";

import { FlaskConical, Users, BarChart3, CheckCircle2 } from "lucide-react";

export default function LabSignalSection() {
  return (
    <div className="space-y-lg">
      <header>
        <div className="mb-2 flex items-center gap-2 text-secondary">
          <FlaskConical className="h-5 w-5" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Step 3 · Lab signal to result
          </span>
        </div>
        <h1 className="mb-2 text-3xl font-bold text-primary">What is happening</h1>
        <p className="max-w-2xl text-sm text-on-surface-variant">
          Structured platform signals from TASD workflows are converted into a usable
          leadership view: cohort movement, confidence, and immediate interpretation.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-outline-variant bg-white p-6 lg:col-span-8">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-lg font-bold text-primary">
              <BarChart3 className="h-5 w-5 text-secondary" />
              Biomarker signal trend
            </h3>
            <span className="rounded-full bg-surface-container px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-outline">
              Real-time
            </span>
          </div>
          <div className="h-56 rounded-xl border border-outline-variant bg-surface-container-low p-4">
            <div className="flex h-full items-end gap-2">
              {[38, 44, 52, 71, 64, 58].map((v, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t ${i === 3 ? "bg-secondary" : "bg-primary/50"}`}
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-outline-variant bg-white p-6">
            <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-outline">
              Key cohort metrics
            </h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">Cohort size</span>
                <span className="font-bold text-primary">320 cases</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">Pattern presence</span>
                <span className="font-bold text-secondary">18%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">Data completeness</span>
                <span className="font-bold text-primary">82%</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-secondary/20 bg-secondary/5 p-6">
            <h4 className="mb-2 text-sm font-bold text-secondary">Interpretation</h4>
            <p className="text-xs leading-relaxed text-on-surface-variant">
              Signal suggests a high-value cohort insight. Route next through Report
              Recovery and OTKP prioritisation to accelerate value conversion.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-outline-variant bg-white p-6">
        <h4 className="mb-4 flex items-center gap-2 text-sm font-bold text-primary">
          <Users className="h-4 w-4 text-secondary" />
          Analyst handoff checklist
        </h4>
        <ul className="space-y-2 text-sm text-on-surface-variant">
          {[
            "Signal quality validated against latest TASD extraction.",
            "Commercial relevance tagged for decision routing.",
            "Owner-ready brief prepared for COO / Commercial lead.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

