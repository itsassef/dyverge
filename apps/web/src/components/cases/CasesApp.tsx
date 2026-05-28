/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock,
  Coins,
  Filter,
  FlaskConical,
  Gavel,
  Lock,
  Package,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { NAV_ITEMS, type ViewType } from "./types";
import DemoSignOut from "@/components/DemoSignOut";
import BoundaryClarity from "./BoundaryClarity";
import LabSignalSection from "@/components/workspace/sections/LabSignalSection";
import OpsSequenceSection from "@/components/workspace/sections/OpsSequenceSection";
import type { DemoRole } from "@/lib/rbac";

type CaseId =
  | "recovery"
  | "gapFinder"
  | "productisation"
  | "labs"
  | "governance";
type RouteType = "recover" | "prioritise" | "package" | "pilot" | "defer";
type CaseStatus = "idle" | "in_progress" | "completed";

type CaseFlow = {
  id: CaseId;
  label: string;
  issueType: "delay" | "package" | "pilot" | "customer-risk" | "other";
  owner: "CEO" | "COO" | "Lab Manager" | "Commercial Head" | "Unassigned";
  route: RouteType | null;
  status: CaseStatus;
  trustChecked: boolean;
  nextAction: string;
  rationale: string;
  valueImpact: number;
  updatedAt: string;
};

type EngineState = {
  flows: Record<CaseId, CaseFlow>;
  recoveredReports: number;
  riskValue: number;
  pilotApproved: boolean;
  selectedLab: "Lab A" | "Lab B" | "Lab C";
  totalValue: number;
};

const CASE_LABELS: Record<CaseId, string> = {
  recovery: "Report recovery",
  gapFinder: "Value gap finder",
  productisation: "OTKP / OBPP priority",
  labs: "Partner readiness",
  governance: "Pilot governance",
};

/** Stable seed timestamp — avoids SSR/client drift from Date.now() at module load. */
const DEMO_SESSION_START = "2026-05-21T00:00:00.000Z";

function nowStamp() {
  return new Date().toISOString();
}

function createInitialFlow(
  id: CaseId,
  issueType: CaseFlow["issueType"],
  nextAction: string,
): CaseFlow {
  return {
    id,
    label: CASE_LABELS[id],
    issueType,
    owner: "Unassigned",
    route: null,
    status: "idle",
    trustChecked: false,
    nextAction,
    rationale: "",
    valueImpact: 0,
    updatedAt: DEMO_SESSION_START,
  };
}

const INITIAL_FLOWS: Record<CaseId, CaseFlow> = {
  recovery: createInitialFlow(
    "recovery",
    "delay",
    "Run trust check and route recommendation.",
  ),
  gapFinder: createInitialFlow(
    "gapFinder",
    "other",
    "Scan top unmonetised assets and rank actions.",
  ),
  productisation: createInitialFlow(
    "productisation",
    "package",
    "Choose launch / prepare / hold package sequence.",
  ),
  labs: createInitialFlow(
    "labs",
    "pilot",
    "Confirm partner readiness and pilot recommendation.",
  ),
  governance: createInitialFlow(
    "governance",
    "pilot",
    "Approve pilot structure and assign commercial owner.",
  ),
};

const INITIAL_STATE: EngineState = {
  flows: INITIAL_FLOWS,
  recoveredReports: 0,
  riskValue: 14200,
  pilotApproved: false,
  selectedLab: "Lab B",
  totalValue: 1240400,
};

type Action =
  | { type: "trust_check"; caseId: CaseId }
  | {
      type: "route_set";
      caseId: CaseId;
      route: RouteType;
      owner: CaseFlow["owner"];
      rationale: string;
      nextAction: string;
    }
  | { type: "mark_complete"; caseId: CaseId; impact: number }
  | { type: "select_lab"; lab: EngineState["selectedLab"] }
  | { type: "pilot_approved"; value: boolean };

function reducer(state: EngineState, action: Action): EngineState {
  if (action.type === "select_lab") return { ...state, selectedLab: action.lab };
  if (action.type === "pilot_approved") return { ...state, pilotApproved: action.value };

  const current = state.flows[action.caseId];
  if (!current) return state;

  if (action.type === "trust_check") {
    return {
      ...state,
      flows: {
        ...state.flows,
        [action.caseId]: {
          ...current,
          trustChecked: true,
          status: current.status === "completed" ? "completed" : "in_progress",
          updatedAt: nowStamp(),
        },
      },
    };
  }

  if (action.type === "route_set") {
    return {
      ...state,
      flows: {
        ...state.flows,
        [action.caseId]: {
          ...current,
          route: action.route,
          owner: action.owner,
          rationale: action.rationale,
          nextAction: action.nextAction,
          status: "in_progress",
          updatedAt: nowStamp(),
        },
      },
    };
  }

  if (action.type === "mark_complete") {
    const updatedFlow: CaseFlow = {
      ...current,
      status: "completed",
      valueImpact: action.impact,
      updatedAt: nowStamp(),
    };
    return {
      ...state,
      flows: { ...state.flows, [action.caseId]: updatedFlow },
      totalValue: state.totalValue + action.impact,
      recoveredReports:
        action.caseId === "recovery" ? state.recoveredReports + 5 : state.recoveredReports,
      riskValue:
        action.caseId === "recovery"
          ? Math.max(0, state.riskValue - 8000)
          : state.riskValue,
    };
  }

  return state;
}

async function fetchRouteRecommendation(input: {
  issueType: CaseFlow["issueType"];
  signalSummary: string;
  trustCheck: string;
  roleHint: string;
}): Promise<{
  route: RouteType;
  owner: "CEO" | "COO" | "Lab Manager" | "Commercial Head";
  rationale: string;
  nextAction: string;
}> {
  try {
    const res = await fetch("/api/decision/route-recommendation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error("route endpoint failed");
    const data = (await res.json()) as {
      route: RouteType;
      owner: "CEO" | "COO" | "Lab Manager" | "Commercial Head";
      rationale: string;
      nextAction: string;
    };
    return data;
  } catch {
    return {
      route:
        input.issueType === "delay"
          ? "recover"
          : input.issueType === "package"
            ? "package"
            : input.issueType === "pilot"
              ? "pilot"
              : "prioritise",
      owner:
        input.issueType === "package"
          ? "CEO"
          : input.issueType === "pilot"
            ? "Commercial Head"
            : "COO",
      rationale: "Fallback route from local decision rules.",
      nextAction: "Assign owner and track action window in workspace.",
    };
  }
}

// --- Components ---

const TopNavBar = ({ role }: { role: DemoRole }) => (
  <header className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between border-b border-outline-variant bg-white px-md">
    <div className="flex items-center gap-md">
      <span className="text-xl font-bold tracking-tight text-primary">
        Oncode Dyverge
      </span>
      <div className="mx-xs h-6 w-px bg-outline-variant"></div>
      <div className="hidden flex-col sm:flex">
        <span className="text-sm font-bold leading-tight text-primary">
          Decision engine
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-on-surface-variant">
          One journey ·{" "}
          {role === "ceo"
            ? "CEO"
            : role === "coo"
              ? "COO"
              : "Research Analyst"}
        </span>
      </div>
    </div>
    <div className="flex items-center gap-md">
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
        <input
          type="text"
          placeholder="Search insights..."
          className="w-48 rounded-lg border border-outline-variant bg-surface-container-low py-2 pl-10 pr-4 text-sm focus:border-primary focus:outline-none md:w-64"
        />
      </div>
      <div className="flex items-center gap-xs">
        <button className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container">
          <RefreshCw className="h-5 w-5" />
        </button>
        <button className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container">
          <Settings className="h-5 w-5" />
        </button>
        <DemoSignOut className="px-2 text-xs font-semibold text-on-surface-variant hover:text-primary" />
        <div className="ml-xs h-8 w-8 overflow-hidden rounded-full border border-outline-variant">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="Profile"
          />
        </div>
      </div>
    </div>
  </header>
);

const SideNavBar = ({ currentView, setView }: { currentView: ViewType, setView: (v: ViewType) => void }) => (
  <aside className="fixed left-0 top-16 h-[calc(100vh-64px)] w-[240px] flex flex-col py-md bg-white border-r border-outline-variant z-40">
    <div className="px-md mb-lg">
      <div className="flex items-center gap-2 mb-1">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h2 className="text-xs font-bold text-primary uppercase tracking-widest leading-none">Navigation</h2>
      </div>
      <p className="mb-lg text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
        TASD value journey · embedded use cases
      </p>
    </div>
    <nav className="flex-1 space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center h-10 px-md relative transition-all duration-200 group ${
              isActive 
              ? 'text-primary' 
              : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}
            <Icon className={`w-5 h-5 mr-sm ${isActive ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`} />
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        );
      })}
    </nav>
    <div className="mt-auto px-md pt-md border-t border-outline-variant space-y-4">
      <button className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold w-full text-left">
        <CheckCircle2 className="w-5 h-5" />
        <span>Support</span>
      </button>
      <button className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors text-sm font-semibold w-full text-left">
        <Settings className="w-5 h-5" />
        <span>Settings</span>
      </button>
    </div>
  </aside>
);

function RightDecisionRail({
  flows,
}: {
  flows: Record<CaseId, CaseFlow>;
}) {
  const live = Object.values(flows).filter((f) => f.status !== "idle");
  return (
  <aside className="fixed right-0 top-16 h-[calc(100vh-64px)] w-[320px] bg-[#F8FAFC] border-l border-outline-variant p-md z-40 overflow-y-auto custom-scrollbar">
    <div className="mb-md text-primary">
      <div className="mb-1 flex items-center gap-2">
        <Brain className="h-5 w-5 shrink-0" />
        <h3 className="text-xs font-bold uppercase tracking-widest">Dyverge decision layer</h3>
      </div>
      <p className="pl-7 text-[10px] leading-snug text-on-surface-variant">
        Platform signals → routes → owners → value proof
      </p>
    </div>
    
    <div className="space-y-md">
      <div className="bg-white border border-outline-variant border-l-4 border-l-primary p-md shadow-sm">
        <p className="text-[10px] text-on-surface-variant uppercase font-bold mb-1">Live cases</p>
        <h4 className="text-sm font-bold mb-2">Owner / route / status</h4>
        <div className="space-y-2">
          {live.length === 0 ? (
            <p className="text-xs text-on-surface-variant">No active cases yet.</p>
          ) : (
            live.map((flow) => (
              <div key={flow.id} className="rounded border border-outline-variant p-2">
                <p className="text-xs font-bold text-primary">{flow.label}</p>
                <p className="text-[10px] text-on-surface-variant">
                  {flow.owner} · {flow.route ?? "pending"} · {flow.status}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-lg border-t border-outline-variant">
        <h5 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-sm">Actionable Intelligence</h5>
        <div className="w-full h-32 bg-surface-container-high rounded-sm mb-2 overflow-hidden flex items-center justify-center">
           <img src="https://images.unsplash.com/photo-1551288049-bbbda5366fd9?auto=format&fit=crop&q=80" alt="Chart" className="opacity-70 grayscale" />
        </div>
        <p className="text-[10px] text-on-surface-variant italic">"Project Alpha conversion probability increased by 14% following action item #42."</p>
      </div>
    </div>

    <div className="mt-xl p-md bg-primary-container rounded border border-on-primary-container/10">
      <div className="flex items-center gap-xs mb-xs">
        <ShieldCheck className="w-4 h-4 text-inverse-primary" />
        <span className="text-[10px] font-bold text-inverse-primary uppercase tracking-tighter">Confidence Rating: 98.4%</span>
      </div>
      <p className="text-[10px] text-on-primary-container leading-relaxed">Based on 14 current market indicators and historical pilot success rates within the ecosystem.</p>
    </div>
  </aside>
  );
}

const Footer = () => (
  <footer className="fixed bottom-0 left-[240px] right-0 h-8 flex items-center justify-between px-md bg-white border-t border-outline-variant z-40">
    <div className="flex gap-md items-center">
      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Oncode Dyverge</span>
      <span className="text-[10px] text-on-surface-variant">Evidence & Source Metadata | Last Updated: 12m ago | Confidence Level: 98.4%</span>
    </div>
    <div className="flex gap-md items-center text-[10px] font-semibold text-on-surface-variant">
      <a href="#" className="hover:text-primary">Data Sources</a>
      <a href="#" className="hover:text-primary">System Health</a>
      <a href="#" className="hover:text-primary">Audit Logs</a>
    </div>
  </footer>
);

// --- Content Views ---

const ExecutiveOverview = () => (
  <div className="space-y-lg">
    <header className="mb-lg">
      <h1 className="text-3xl font-bold text-primary mb-2">Executive Value Overview</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Step 1 of the Dyverge journey (TASD v3): leadership view of value movement, commercial risk and pilot readiness — the same shell as report recovery, OTKP priority and partner governance below.</p>
    </header>

    <div className="grid grid-cols-5 gap-sm">
      <div className="bg-white border border-outline-variant p-md">
        <p className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase mb-md">Reports at risk</p>
        <div className="flex items-end justify-between">
          <span className="text-4xl font-bold text-amber-600">18</span>
          <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Amber</span>
        </div>
      </div>
      <div className="bg-white border border-outline-variant p-md">
        <p className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase mb-md">Priority recovery</p>
        <div className="flex items-end justify-between">
          <span className="text-4xl font-bold text-emerald-600">5</span>
          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Green</span>
        </div>
      </div>
      <div className="bg-white border border-outline-variant p-md">
        <p className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase mb-md">Ready for review</p>
        <div className="flex items-end justify-between">
          <span className="text-4xl font-bold text-primary">2</span>
          <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-0.5 rounded uppercase">Teal</span>
        </div>
      </div>
      <div className="bg-white border border-outline-variant p-md">
        <p className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase mb-md">Ready for scoring</p>
        <div className="flex items-end justify-between">
          <span className="text-4xl font-bold text-secondary">5</span>
          <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded uppercase">Slate</span>
        </div>
      </div>
      <div className="bg-white border border-outline-variant p-md flex flex-col justify-between">
        <p className="text-[10px] font-bold text-on-surface-variant tracking-wider uppercase">Value Status</p>
        <div className="flex items-end justify-between">
          <span className="text-xl font-bold text-emerald-600">Recovering</span>
          <TrendingUp className="w-5 h-5 text-emerald-600" />
        </div>
      </div>
    </div>

    <div className="bg-white border border-outline-variant rounded-lg overflow-hidden">
      <div className="px-md py-sm border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
        <h2 className="text-base font-bold text-primary font-section-title">Today’s Decision Priorities</h2>
        <button className="bg-primary text-white px-md py-1 text-[10px] font-bold rounded">EXPORT BRIEF</button>
      </div>
      <div className="divide-y divide-outline-variant">
        {[
          { title: "Report delay affecting key hospital account", sub: "Financial impact: $24.5k/mo | Time in queue: 48h+", badge: "High Risk", color: "bg-red-50", text: "text-red-700", bgBadge: "bg-red-100", action: "Review Impact" },
          { title: "OTKP Package A ready for commercial review", sub: "Includes: 14 Lab Profiles | Pricing Model: Subscription Tier", badge: "Opportunity", color: "bg-emerald-50", text: "text-emerald-700", bgBadge: "bg-emerald-100", action: "Open Package" },
          { title: "Lab B strongest candidate for Oncode Box pilot", sub: "Metric: 98% Confidence | Ops capacity: High", badge: "Strategic", color: "bg-secondary-container/50", text: "text-on-secondary-container", bgBadge: "bg-secondary-container", action: "View Labs" },
          { title: "Two reports suitable for premium report tier test", sub: "Upsell potential: $4,200 | Clinical relevance: High", badge: "Growth", color: "bg-surface-container-highest", text: "text-on-surface-variant", bgBadge: "bg-surface-container", action: "Review Tier" }
        ].map((item, idx) => (
          <div key={idx} className="px-md py-md flex items-center hover:bg-surface-container-lowest transition-colors group">
            <div className={`w-10 h-10 flex items-center justify-center ${item.color} rounded-sm mr-md whitespace-nowrap`}>
              {idx === 0 ? <AlertTriangle className="w-5 h-5 text-red-600" /> : <Package className={`w-5 h-5 ${item.text}`} />}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-primary">{item.title}</h4>
              <p className="text-[10px] text-on-surface-variant">{item.sub}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`${item.bgBadge} ${item.text} text-[10px] font-bold px-3 py-1 rounded-full uppercase`}>{item.badge}</span>
              <span className="text-[10px] font-semibold text-on-surface-variant group-hover:text-primary cursor-pointer underline">{item.action}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

function ManagementBrief({ state }: { state: EngineState }) {
  const completed = Object.values(state.flows).filter((f) => f.status === "completed");
  const stuck = Object.values(state.flows).filter((f) => f.status === "in_progress");
  const movedText =
    completed.length > 0
      ? `${completed.length} case flows completed with +$${completed
          .reduce((s, f) => s + f.valueImpact, 0)
          .toLocaleString()} impact.`
      : "No case flow has been completed yet.";
  return (
  <div className="space-y-lg max-w-4xl mx-auto">
    <div className="flex justify-between items-end border-b border-primary pb-sm mb-md">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline">Step 10</span>
        <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">Confidential | Management Report</span>
        <h1 className="text-3xl font-bold text-primary mt-1">Management Brief: This Week’s Value Movement</h1>
      </div>
      <div className="text-right text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
        <p>ISSUED: 12 OCT 2023</p>
        <p>REF: DYV-2023-42</p>
      </div>
    </div>

    <section className="p-md border border-outline-variant bg-white rounded-lg">
      <p className="text-lg font-medium italic text-primary leading-relaxed opacity-90">{movedText}</p>
    </section>

    <div className="grid grid-cols-12 gap-md">
       <div className="col-span-7 bg-white border border-outline-variant p-md rounded-lg">
          <div className="flex items-center gap-2 mb-md">
            <TrendingUp className="w-5 h-5 text-secondary" />
            <h3 className="text-lg font-bold text-primary">What moved</h3>
          </div>
          <ul className="space-y-md">
            <li className="flex items-start gap-sm">
              <div className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0" />
              <div>
                <p className="text-sm font-bold text-primary">{state.recoveredReports} high-priority reports recovered</p>
                <p className="text-[10px] text-on-surface-variant">Validated and updated from live case execution.</p>
              </div>
            </li>
            <li className="flex items-start gap-sm">
              <div className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0" />
              <div>
                <p className="text-sm font-bold text-primary">{state.flows.productisation.status === "completed" ? "OTKP route approved" : "OTKP route pending"}</p>
                <p className="text-[10px] text-on-surface-variant">{state.flows.productisation.nextAction}</p>
              </div>
            </li>
          </ul>
       </div>
       <div className="col-span-5 bg-white border border-outline-variant p-md rounded-lg flex flex-col">
          <h3 className="text-lg font-bold text-primary mb-md">Value status</h3>
          <div className="space-y-sm flex-1 flex flex-col justify-center">
             <div className="flex items-center justify-between p-sm bg-surface-container-low border border-outline-variant rounded">
               <span className="text-xs font-bold text-on-primary-container">Turnaround risk</span>
               <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">{state.riskValue < 14200 ? "IMPROVING" : "AT RISK"}</span>
             </div>
             <div className="flex items-center justify-between p-sm bg-surface-container-low border border-outline-variant rounded">
               <span className="text-xs font-bold text-on-primary-container">Paid pilot opportunity</span>
               <span className="text-[10px] font-bold text-secondary bg-secondary-container/20 px-2 py-0.5 rounded-full border border-secondary-container/30">{state.pilotApproved ? "APPROVED" : "PENDING"}</span>
             </div>
          </div>
       </div>
       <div className="col-span-12 bg-white border border-outline-variant p-md rounded-lg">
          <div className="flex items-center gap-2 mb-md text-error">
             <AlertTriangle className="w-5 h-5" />
             <h3 className="text-lg font-bold">What is stuck</h3>
          </div>
          <div className="grid grid-cols-2 gap-md">
             <div className="p-sm bg-error-container/5 border border-error/10 rounded flex items-start gap-sm">
               <Lock className="w-4 h-4 text-error shrink-0 mt-1" />
               <div>
                 <p className="text-sm font-bold text-primary">{stuck.length} active flows pending completion</p>
                 <p className="text-[10px] text-on-surface-variant">Resource bottleneck in Quality Assurance identified.</p>
               </div>
             </div>
             <div className="p-sm bg-error-container/5 border border-error/10 rounded flex items-start gap-sm">
               <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-1" />
               <div>
                 <p className="text-sm font-bold text-primary">Selected pilot lab: {state.selectedLab}</p>
                 <p className="text-[10px] text-on-surface-variant">{state.flows.labs.nextAction}</p>
               </div>
             </div>
          </div>
       </div>
    </div>
  </div>
);
}

function PartnerLabs({
  state,
  onSelectLab,
  onRoute,
  onComplete,
}: {
  state: EngineState;
  onSelectLab: (lab: EngineState["selectedLab"]) => void;
  onRoute: (caseId: CaseId, signal: string) => Promise<void>;
  onComplete: (caseId: CaseId, impact: number) => void;
}) {
  const selected = state.selectedLab;
  const flow = state.flows.labs;
  return (
  <div className="space-y-lg">
    <header className="mb-lg">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-2">Step 7</p>
      <h1 className="text-3xl font-bold text-primary mb-2">Partner Lab Readiness Scorecard</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Comprehensive evaluation of potential regional partners based on technical compatibility, commercial viability, and organizational alignment. Dyverge prioritizes high-conversion pilots to minimize resource waste.</p>
    </header>

    <div className="grid grid-cols-3 gap-md mb-lg">
      {[
        { label: "Market Saturation", val: "12.4%", progress: 12.4, color: "bg-primary" },
        { label: "Avg. Integration Time", val: "42 Days", progress: 50, color: "bg-secondary" },
        { label: "Forecasted Yield", val: "$1.2M", extra: "+18%", progress: 66.6, color: "bg-primary" }
      ].map((stat, i) => (
        <div key={i} className="p-md bg-white border border-outline-variant rounded-lg">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
          <p className="text-2xl font-bold text-primary">{stat.val} {stat.extra && <span className="text-xs font-normal text-emerald-600 ml-2">{stat.extra}</span>}</p>
          <div className="mt-3 h-1 bg-surface-container rounded-full overflow-hidden">
            <div className={`${stat.color} h-full`} style={{ width: `${stat.progress}%` }} />
          </div>
        </div>
      ))}
    </div>

    <div className="bg-white border border-outline-variant rounded-lg overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-surface-container-low border-b border-outline-variant">
            {['Potential Lab', 'Technical Fit', 'Sample Volume', 'Leadership Commitment', 'IT Readiness', 'Support Burden', 'Recommendation'].map(h => (
              <th key={h} className="px-md py-4 text-[10px] font-bold text-on-surface uppercase tracking-widest">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant text-[13px]">
          <tr
            className={`hover:bg-surface-container transition-colors ${
              selected === "Lab A" ? "bg-primary/5" : ""
            }`}
            onClick={() => onSelectLab("Lab A")}
          >
            <td className="px-md py-4 font-bold">Lab A</td>
            <td className="px-md py-4"><span className="text-[10px] font-bold bg-primary-container text-on-primary-container px-2 py-0.5 rounded uppercase">Strong Fit</span></td>
            <td className="px-md py-4">Low Volume</td>
            <td className="px-md py-4">Moderate</td>
            <td className="px-md py-4 font-bold text-primary">Strong IT</td>
            <td className="px-md py-4">Low</td>
            <td className="px-md py-4"><span className="bg-surface-container px-3 py-1 rounded text-[10px] font-bold uppercase">Nurture</span></td>
          </tr>
          <tr
            className={`border-l-4 transition-colors ${
              selected === "Lab B"
                ? "bg-primary-fixed-dim/20 border-primary"
                : "bg-primary-fixed-dim/5 border-transparent"
            }`}
            onClick={() => onSelectLab("Lab B")}
          >
            <td className="px-md py-4 font-bold flex items-center gap-2">Lab B <CheckCircle2 className="w-3 h-3 text-primary" /></td>
            <td className="px-md py-4"><span className="text-[10px] font-bold bg-primary-container text-on-primary-container px-2 py-0.5 rounded uppercase">Strong Fit</span></td>
            <td className="px-md py-4 font-bold">High Volume</td>
            <td className="px-md py-4 font-bold text-primary">Strong Leadership</td>
            <td className="px-md py-4">Ready</td>
            <td className="px-md py-4">Minimal</td>
            <td className="px-md py-4"><span className="bg-primary text-white px-3 py-1 rounded text-[10px] font-bold uppercase">Pilot First</span></td>
          </tr>
          <tr
            className={`opacity-70 transition-colors ${
              selected === "Lab C" ? "bg-error-container/20 opacity-100" : ""
            }`}
            onClick={() => onSelectLab("Lab C")}
          >
            <td className="px-md py-4 font-bold">Lab C</td>
            <td className="px-md py-4">Medium Fit</td>
            <td className="px-md py-4">Medium Volume</td>
            <td className="px-md py-4 text-error">Weak Leadership</td>
            <td className="px-md py-4">Manual Sync</td>
            <td className="px-md py-4 text-error font-bold">High Support Burden</td>
            <td className="px-md py-4"><span className="bg-error-container text-on-error-container px-3 py-1 rounded text-[10px] font-bold uppercase">Defer</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="rounded-lg border border-outline-variant bg-white p-4">
      <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
        Working flow: partner readiness
      </p>
      <p className="text-xs text-on-surface-variant mb-3">
        Selected: {selected} · Owner: {flow.owner} · Route: {flow.route ?? "pending"} · Status: {flow.status}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() =>
            void onRoute(
              "labs",
              `${selected} readiness profile assessed for paid Oncode Box pilot.`,
            )
          }
          className="rounded bg-primary px-3 py-1.5 text-[10px] font-bold uppercase text-white"
        >
          Recommend Route
        </button>
        <button
          onClick={() => onComplete("labs", 24000)}
          className="rounded border border-outline-variant px-3 py-1.5 text-[10px] font-bold uppercase text-primary"
        >
          Mark Completed
        </button>
      </div>
    </div>
  </div>
);
}

function Productisation({
  state,
  onRoute,
  onComplete,
}: {
  state: EngineState;
  onRoute: (caseId: CaseId, signal: string) => Promise<void>;
  onComplete: (caseId: CaseId, impact: number) => void;
}) {
  const flow = state.flows.productisation;
  return (
  <div className="space-y-lg flex flex-col h-full">
    <header className="mb-lg">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-2">Step 6</p>
      <h1 className="text-3xl font-bold text-primary mb-2">Commercial Prioritisation</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Determine optimal commercialisation sequences for OTKP (Oncode Technology Knowledge Packages) based on market demand and asset readiness.</p>
    </header>

    <div className="flex-1 bg-white border border-outline-variant p-lg flex flex-col relative rounded-xl shadow-sm min-h-[500px]">
      <div className="flex-1 relative border-l-2 border-b-2 border-primary/20 mt-4 ml-12 mb-12">
        <div className="absolute -left-12 top-1/2 -rotate-90 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Readiness →</div>
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Commercial Demand →</div>
        
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="border-r border-b border-outline-variant/30 border-dashed bg-secondary-container/5 relative p-4 flex flex-col">
              <span className="text-[10px] font-bold opacity-30 uppercase">Prepare next (Package B)</span>
            </div>
            <div className="border-b border-outline-variant/30 border-dashed bg-primary-fixed-dim/5 relative p-4 flex flex-col items-end">
              <span className="text-[10px] font-bold text-primary uppercase">Launch now (Package A)</span>
            </div>
            <div className="border-r border-outline-variant/30 border-dashed relative p-4 flex flex-col justify-end">
              <span className="text-[10px] font-bold opacity-30 uppercase">Defer</span>
            </div>
            <div className="bg-surface-container relative p-4 flex flex-col items-end justify-end">
              <span className="text-[10px] font-bold opacity-30 uppercase">Hold (Package C)</span>
            </div>
        </div>

        {/* Floating Product Nodes */}
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="absolute top-[15%] right-[15%] w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-xl font-bold shadow-xl border-4 border-white/20"
        >A</motion.div>
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }}
          className="absolute top-[25%] left-[30%] w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white text-lg font-bold shadow-lg border-2 border-white/50"
        >B</motion.div>
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
          className="absolute bottom-[20%] right-[30%] w-12 h-12 rounded-full border-2 border-primary bg-white flex items-center justify-center text-primary text-lg font-bold shadow-sm"
        >C</motion.div>
      </div>

      <div className="mt-lg p-sm bg-surface-container-low rounded-lg border border-outline-variant flex items-center gap-md">
         <TrendingUp className="w-5 h-5 text-primary" />
         <p className="text-xs text-on-surface-variant">
           <strong className="text-on-surface">Dyverge Insight:</strong> Dyverge does not create the OTKP. It helps decide which OTKP should be sold first.
         </p>
      </div>
      <div className="mt-4 rounded-lg border border-outline-variant bg-white p-4">
        <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
          Working flow: OTKP prioritisation
        </p>
        <p className="text-xs text-on-surface-variant mb-3">{flow.nextAction}</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => void onRoute("productisation", "OTKP package readiness and demand scored.")}
            className="rounded bg-primary px-3 py-1.5 text-[10px] font-bold uppercase text-white"
          >
            Recommend Route
          </button>
          <button
            onClick={() => onComplete("productisation", 92000)}
            className="rounded border border-outline-variant px-3 py-1.5 text-[10px] font-bold uppercase text-primary"
          >
            Mark Completed
          </button>
        </div>
      </div>
    </div>
  </div>
);
}

function ReportRecovery({
  state,
  onTrustCheck,
  onRoute,
  onComplete,
}: {
  state: EngineState;
  onTrustCheck: (caseId: CaseId) => void;
  onRoute: (caseId: CaseId, signal: string) => Promise<void>;
  onComplete: (caseId: CaseId, impact: number) => void;
}) {
  const flow = state.flows.recovery;
  return (
  <div className="space-y-lg">
    <header className="mb-lg">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-2">Step 4</p>
      <h1 className="text-3xl font-bold text-primary mb-2">Report Recovery Stream</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Dyverge monitors the report lifecycle from the partner labs to identify and recapture lost commercial value. AI-driven audits correlate lab outputs with hospital records to ensure 100% recovery.</p>
    </header>

    <div className="grid grid-cols-4 gap-md">
      <div className="bg-white border border-outline-variant p-md rounded-lg">
        <div className="flex items-center gap-2 mb-2 text-on-surface-variant">
          <Clock className="w-4 h-4 text-secondary" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Average Recovery Time</span>
        </div>
        <p className="text-2xl font-bold text-primary">4.2 Days</p>
        <p className="text-[10px] text-emerald-600 font-bold mt-1">12% FASTER THAN AVG</p>
      </div>
      <div className="bg-white border border-outline-variant p-md rounded-lg">
        <div className="flex items-center gap-2 mb-2 text-on-surface-variant">
          <Coins className="w-4 h-4 text-emerald-600" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Recaptured This Month</span>
        </div>
        <p className="text-2xl font-bold text-primary">$412,850</p>
        <p className="text-[10px] text-emerald-600 font-bold mt-1">↑ 8.4% VS LAST MONTH</p>
      </div>
      <div className="bg-white border border-outline-variant p-md rounded-lg">
        <div className="flex items-center gap-2 mb-2 text-on-surface-variant">
          <Activity className="w-4 h-4 text-amber-600" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Active Audit Stream</span>
        </div>
        <p className="text-2xl font-bold text-primary">1,240 Reports</p>
        <p className="text-[10px] text-on-surface-variant font-bold mt-1">98.2% DATA INTEGRITY</p>
      </div>
      <div className="bg-white border border-outline-variant p-md rounded-lg">
        <div className="flex items-center gap-2 mb-2 text-on-surface-variant">
          <AlertTriangle className="w-4 h-4 text-error" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Leakage Risk</span>
        </div>
        <p className="text-2xl font-bold text-error">${state.riskValue.toLocaleString()}</p>
        <p className="text-[10px] text-error font-bold mt-1">REQUIRES ATTENTION</p>
      </div>
    </div>

    <div className="bg-white border border-outline-variant rounded-lg overflow-hidden">
      <div className="px-md py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Audit Queue</h3>
        </div>
        <div className="flex gap-2">
          <button className="text-[10px] font-bold px-3 py-1 border border-outline-variant rounded bg-white">ALL STATUS</button>
          <button className="text-[10px] font-bold px-3 py-1 bg-primary text-white rounded">RUN GLOBAL AUDIT</button>
        </div>
      </div>
      <div className="divide-y divide-outline-variant">
        {[
          { id: "R-9042", lab: "Partner Lab A", value: "$4,200", status: "In Audit", confidence: "94%", color: "text-amber-600", bg: "bg-amber-50" },
          { id: "R-9043", lab: "Regional Center B", value: "$1,800", status: "Verified", confidence: "99%", color: "text-emerald-600", bg: "bg-emerald-50" },
          { id: "R-9044", lab: "Partner Lab A", value: "$12,400", status: "Flagged", confidence: "68%", color: "text-error", bg: "bg-error-container/20" },
          { id: "R-9045", lab: "Specialist Lab D", value: "$3,100", status: "In Audit", confidence: "92%", color: "text-amber-600", bg: "bg-amber-50" },
        ].map((row, i) => (
          <div key={i} className="px-md py-4 flex items-center hover:bg-surface-container-lowest transition-colors">
            <div className="flex-1">
              <p className="text-xs font-bold text-primary">{row.id}</p>
              <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-tighter">{row.lab}</p>
            </div>
            <div className="w-24">
              <p className="text-xs font-bold text-on-surface">{row.value}</p>
              <p className="text-[10px] text-on-surface-variant">Est. Recovery</p>
            </div>
            <div className="w-32">
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase border ${row.color} ${row.bg} border-current`}>
                {row.status}
              </span>
            </div>
            <div className="w-24 text-right">
              <p className="text-xs font-bold text-primary">{row.confidence}</p>
              <p className="text-[10px] text-on-surface-variant">AI Confidence</p>
            </div>
            <button className="ml-md p-2 hover:bg-surface-container rounded-full text-on-surface-variant">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
    <div className="rounded-lg border border-outline-variant bg-white p-4">
      <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
        Working flow: delay to recovery
      </p>
      <p className="text-xs text-on-surface-variant mb-3">
        Owner: {flow.owner} · Route: {flow.route ?? "pending"} · Status: {flow.status}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onTrustCheck("recovery")}
          className="rounded border border-outline-variant px-3 py-1.5 text-[10px] font-bold uppercase text-primary"
        >
          Trust Check
        </button>
        <button
          onClick={() => void onRoute("recovery", "18 delayed reports and one high-risk account.")}
          className="rounded bg-primary px-3 py-1.5 text-[10px] font-bold uppercase text-white"
        >
          Recommend Route
        </button>
        <button
          onClick={() => onComplete("recovery", 48000)}
          className="rounded border border-outline-variant px-3 py-1.5 text-[10px] font-bold uppercase text-primary"
        >
          Execute + Complete
        </button>
      </div>
    </div>
  </div>
);
}

function PilotGovernance({
  state,
  onRoute,
  onPilotApproved,
  onComplete,
}: {
  state: EngineState;
  onRoute: (caseId: CaseId, signal: string) => Promise<void>;
  onPilotApproved: (value: boolean) => void;
  onComplete: (caseId: CaseId, impact: number) => void;
}) {
  const flow = state.flows.governance;
  return (
  <div className="space-y-lg">
    <header className="mb-lg">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-2">Step 8</p>
      <h1 className="text-3xl font-bold text-primary mb-2">Pilot Governance & Gates</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Dyverge enforces strict ROI-based governance on all regional pilots. AI analysis monitors "leakage" in pilot support and provides data-driven go/no-go triggers.</p>
    </header>

    <div className="grid grid-cols-12 gap-md">
      <div className="col-span-8 space-y-md">
        <div className="bg-white border border-outline-variant rounded-lg p-md">
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-md flex items-center gap-2">
            <Gavel className="w-4 h-4" />
            Active Pilot Status
          </h3>
          <div className="space-y-lg">
            {[
              { name: "Alpha: Regional Integration", partner: "Lab B", status: "Gate 3: Commercial", progress: 65, statusLabel: "On Track", color: "text-emerald-600" },
              { name: "Beta: Clinical Validation", partner: "Lab A", status: "Gate 1: Technical", progress: 25, statusLabel: "At Risk", color: "text-amber-600" },
              { name: "Gamma: Value Recapture", partner: "Secondary Network", status: "Gate 4: Launch", progress: 90, statusLabel: "Excellent", color: "text-primary" }
            ].map((p, i) => (
              <div key={i} className="space-y-sm">
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="text-sm font-bold text-primary">{p.name}</h4>
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-tighter">Partner: {p.partner}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-bold uppercase ${p.color}`}>{p.statusLabel}</span>
                    <p className="text-[10px] text-on-surface-variant uppercase font-bold">{p.status}</p>
                  </div>
                </div>
                <div className="h-2 bg-surface-container rounded-full overflow-hidden">
                  <div className={`h-full bg-primary`} style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary-container/10 border border-primary/20 rounded-lg p-md">
          <div className="flex items-center gap-2 mb-sm">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-bold text-primary">Governance Intelligence</h3>
          </div>
          <p className="text-sm leading-relaxed text-on-primary-container">"System analysis indicates Alpha pilot is consuming 40% more technical resource than projected. However, conversion probability remains high (94%). Recommend maintaining current velocity but deferring Phase 2 headcount allocation."</p>
        </div>
      </div>

      <div className="col-span-4 space-y-md">
        <div className="bg-white border border-outline-variant rounded-lg p-md">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-md">Governance Scorecard</h3>
          <div className="space-y-md">
             <div className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-[11px] font-bold text-on-surface">Time to Value</span>
                <span className="text-sm font-bold text-emerald-600">38 Days</span>
             </div>
             <div className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-[11px] font-bold text-on-surface">Support Burden</span>
                <span className="text-sm font-bold text-amber-600">Medium-High</span>
             </div>
             <div className="flex justify-between items-center py-2 border-b border-outline-variant border-dashed">
                <span className="text-[11px] font-bold text-on-surface">Conversion Propensity</span>
                <span className="text-sm font-bold text-primary">94.2%</span>
             </div>
             <div className="flex justify-between items-center py-2">
                <span className="text-[11px] font-bold text-on-surface">Resource Efficiency</span>
                <span className="text-sm font-bold text-emerald-600">82%</span>
             </div>
          </div>
        </div>

        <div className="bg-surface-container-high rounded-lg p-md flex flex-col items-center text-center">
           <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-2">
              <Activity className="w-6 h-6 text-primary" />
           </div>
           <h4 className="text-xs font-bold text-primary uppercase">Trigger: Revise Protocol</h4>
           <p className="text-[10px] text-on-surface-variant mt-1">Beta pilot is currently 14 days behind technical readiness gate.</p>
           <button
             onClick={() => void onRoute("governance", "Pilot support burden and conversion risk reviewed.")}
             className="mt-md w-full bg-primary text-white py-2 text-[10px] font-bold rounded uppercase"
           >
             Recommend Route
           </button>
        </div>
      </div>
    </div>
    <div className="rounded-lg border border-outline-variant bg-white p-4">
      <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
        Working flow: Oncode Box pilot governance
      </p>
      <p className="text-xs text-on-surface-variant mb-3">
        Owner: {flow.owner} · Route: {flow.route ?? "pending"} · Status: {flow.status}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onPilotApproved(!state.pilotApproved)}
          className="rounded border border-outline-variant px-3 py-1.5 text-[10px] font-bold uppercase text-primary"
        >
          {state.pilotApproved ? "Revoke Pilot Approval" : "Approve Pilot"}
        </button>
        <button
          onClick={() => onComplete("governance", 36000)}
          className="rounded bg-primary px-3 py-1.5 text-[10px] font-bold uppercase text-white"
        >
          Mark Governance Complete
        </button>
      </div>
    </div>
  </div>
);
}

function BenefitRealisation({ state }: { state: EngineState }) {
  const completed = Object.values(state.flows).filter((f) => f.status === "completed");
  const completedImpact = completed.reduce((sum, f) => sum + f.valueImpact, 0);
  return (
  <div className="space-y-lg">
    <header className="mb-lg">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-2">Step 9</p>
      <h1 className="text-3xl font-bold text-primary mb-2">Benefit Realisation Matrix</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Dyverge quantifies the bridge between clinical evidence and commercial ROI. Track the actual vs. projected value captured across the Oncode ecosystem.</p>
    </header>

    <div className="grid grid-cols-3 gap-md">
      <div className="bg-white border-outline-variant border p-lg rounded-xl shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
          <TrendingUp className="w-24 h-24 text-primary" />
        </div>
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-1">Total Value Captured</p>
        <p className="text-4xl font-bold text-primary">${state.totalValue.toLocaleString()}</p>
        <div className="mt-4 flex items-center gap-2">
          <span className="text-emerald-600 text-xs font-bold leading-none">+${completedImpact.toLocaleString()}</span>
          <span className="text-[10px] text-on-surface-variant font-bold leading-none">PV. QUARTER</span>
        </div>
      </div>
      
      <div className="bg-white border-outline-variant border p-lg rounded-xl shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
          <ShieldCheck className="w-24 h-24 text-secondary" />
        </div>
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-1">Commercial Integrity</p>
        <p className="text-4xl font-bold text-secondary">98.4%</p>
        <div className="mt-4 flex items-center gap-2">
          <span className="text-emerald-600 text-xs font-bold">STABLE</span>
          <span className="text-[10px] text-on-surface-variant font-bold leading-none">DATA ACCURACY</span>
        </div>
      </div>

      <div className="bg-white border-outline-variant border p-lg rounded-xl shadow-sm relative overflow-hidden group border-l-4 border-l-emerald-500">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform font-bold text-5xl">ROI</div>
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-1">Program ROI</p>
        <p className="text-4xl font-bold text-primary">3.2x</p>
        <div className="mt-4 flex items-center gap-2">
          <span className="text-emerald-600 text-xs font-bold">PEAK STAGE</span>
          <span className="text-[10px] text-on-surface-variant font-bold leading-none">ON TARGET</span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-lg mt-md">
       <div className="bg-white border border-outline-variant rounded-lg p-md">
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-md">Value Breakdown by Stream</h3>
          <div className="space-y-md">
            {[
              { label: "Report Recovery", value: `$${state.flows.recovery.valueImpact.toLocaleString()}`, percent: state.flows.recovery.status === "completed" ? 85 : 40, color: "bg-emerald-600" },
              { label: "OTKP Productisation", value: `$${state.flows.productisation.valueImpact.toLocaleString()}`, percent: state.flows.productisation.status === "completed" ? 78 : 28, color: "bg-primary" },
              { label: "Partner / Pilots", value: `$${(state.flows.labs.valueImpact + state.flows.governance.valueImpact).toLocaleString()}`, percent: state.pilotApproved ? 64 : 32, color: "bg-secondary" }
            ].map((s, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-on-surface-variant uppercase">{s.label}</span>
                  <span className="text-primary">{s.value}</span>
                </div>
                <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div className={`h-full ${s.color}`} style={{ width: `${s.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
       </div>

       <div className="bg-surface-container-low border border-outline-variant rounded-lg p-md">
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-md flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Performance Correlation
          </h3>
          <div className="aspect-[16/6] bg-white border border-outline-variant/30 rounded flex items-center justify-center p-md">
             <div className="flex-1 h-full flex items-end gap-1 px-4">
                {[45, 60, 55, 75, 90, 85, 95, 100, 92, 98, 105, 110].map((h, i) => (
                  <div key={i} className="flex-1 bg-primary/20 hover:bg-primary transition-colors rounded-t" style={{ height: `${h}%` }} />
                ))}
             </div>
          </div>
          <p className="text-[10px] text-on-surface-variant mt-md text-center">Value capture tracks in close correlation to pilot conversion gates.</p>
       </div>
    </div>
  </div>
);
}

function ValueGapFinder({
  state,
  onRoute,
  onComplete,
}: {
  state: EngineState;
  onRoute: (caseId: CaseId, signal: string) => Promise<void>;
  onComplete: (caseId: CaseId, impact: number) => void;
}) {
  const flow = state.flows.gapFinder;
  return (
  <div className="space-y-lg">
    <header className="mb-lg">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mb-2">Step 5</p>
      <h1 className="text-3xl font-bold text-primary mb-2">Value Gap & Leakage Finder</h1>
      <p className="text-sm text-on-surface-variant max-w-2xl">Dyverge scans the end-to-end clinical workflow to identify areas where value is "leaking" due to operational delays or reporting gaps.</p>
    </header>

    <div className="bg-white border border-outline-variant rounded-xl p-lg relative min-h-[400px]">
       <div className="flex justify-between items-center mb-md">
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
            <Search className="w-4 h-4" />
            Live Gap Scan
          </h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-error" />
              <span className="text-[10px] font-bold uppercase">Critical Gap</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="text-[10px] font-bold uppercase">Bottleneck</span>
            </div>
          </div>
       </div>

       <div className="relative border-2 border-outline-variant border-dashed rounded-lg p-xl flex items-center justify-center min-h-[300px] overflow-hidden">
          {/* Abstract Scan Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--color-primary)_0%,transparent_70%)] animate-pulse" />
          
          <div className="relative z-10 grid grid-cols-4 gap-md w-full max-w-2xl">
            {[
              { label: "Lab Intake", gap: "None", status: "ok" },
              { label: "Data Quality", gap: "$12k Leakage", status: "critical" },
              { label: "Turnaround", gap: "24h Delay", status: "warning" },
              { label: "Commercial", gap: "None", status: "ok" }
            ].map((node, i) => (
              <div key={i} className="flex flex-col items-center gap-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-2 ${
                  node.status === 'ok' ? 'bg-emerald-50 border-emerald-500' :
                  node.status === 'critical' ? 'bg-error-container border-error' :
                  'bg-amber-50 border-amber-500'
                }`}>
                  {node.status === 'ok' ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> :
                   node.status === 'critical' ? <AlertTriangle className="w-6 h-6 text-error" /> :
                   <Activity className="w-6 h-6 text-amber-600" />}
                </div>
                <div className="text-center">
                  <p className="text-[11px] font-bold text-primary uppercase">{node.label}</p>
                  <p className={`text-[10px] font-bold ${node.status === 'ok' ? 'text-emerald-600' : node.status === 'critical' ? 'text-error' : 'text-amber-600'}`}>{node.gap}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Connection Lines */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-outline-variant -translate-y-1/2 -z-10" />
       </div>

       <div className="mt-lg p-md bg-surface-container-lowest border border-outline-variant rounded-lg">
          <p className="text-[11px] font-bold text-primary mb-1 uppercase">Top Recommended Action</p>
          <div className="flex justify-between items-center">
             <p className="text-xs text-on-surface">Optimize "Data Quality" node at Lab A to prevent $12,000 monthly leakage from missing clinical endpoints.</p>
             <button
               onClick={() => void onRoute("gapFinder", "Asset readiness and demand mismatch detected.")}
               className="bg-primary text-white px-4 py-1.5 text-[10px] font-bold rounded uppercase flex items-center gap-2"
             >
               Recommend Route
               <ArrowRight className="w-3 h-3" />
             </button>
          </div>
       </div>
       <div className="mt-3 flex flex-wrap gap-2">
         <button
           onClick={() => onComplete("gapFinder", 28000)}
           className="rounded border border-outline-variant px-3 py-1.5 text-[10px] font-bold uppercase text-primary"
         >
           Mark Gap Flow Complete
         </button>
         <p className="self-center text-xs text-on-surface-variant">
           Owner: {flow.owner} · Route: {flow.route ?? "pending"} · Status: {flow.status}
         </p>
       </div>
    </div>
  </div>
);
}

// --- Main App ---

export default function CasesApp({
  userRole,
  initialView,
}: {
  userRole: DemoRole;
  initialView: ViewType;
}) {
  const [currentView, setCurrentView] = React.useState<ViewType>(initialView);
  const [state, dispatch] = React.useReducer(reducer, INITIAL_STATE);

  const trustCheck = React.useCallback((caseId: CaseId) => {
    dispatch({ type: "trust_check", caseId });
  }, []);

  const runRoute = React.useCallback(
    async (caseId: CaseId, signal: string) => {
      const result = await fetchRouteRecommendation({
        issueType: state.flows[caseId].issueType,
        signalSummary: signal,
        trustCheck: state.flows[caseId].trustChecked
          ? "Data is sufficient to act."
          : "Pre-check partially complete, proceed with caution.",
        roleHint:
          userRole === "ceo" ? "CEO" : userRole === "coo" ? "COO" : "Research Analyst",
      });
      dispatch({
        type: "route_set",
        caseId,
        route: result.route,
        owner: result.owner,
        rationale: result.rationale,
        nextAction: result.nextAction,
      });
    },
    [state.flows, userRole],
  );

  const completeCase = React.useCallback((caseId: CaseId, impact: number) => {
    dispatch({ type: "mark_complete", caseId, impact });
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <TopNavBar role={userRole} />
      <SideNavBar currentView={currentView} setView={setCurrentView} />
      
      <main className="ml-[240px] mr-[320px] mt-16 p-lg min-h-[calc(100vh-64px)] pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {currentView === "overview" && <ExecutiveOverview />}
            {currentView === "boundary" && <BoundaryClarity />}
            {currentView === "labSignals" && <LabSignalSection />}
            {currentView === "brief" && <ManagementBrief state={state} />}
            {currentView === "labs" && (
              <PartnerLabs
                state={state}
                onSelectLab={(lab) => dispatch({ type: "select_lab", lab })}
                onRoute={runRoute}
                onComplete={completeCase}
              />
            )}
            {currentView === "productisation" && (
              <Productisation
                state={state}
                onRoute={runRoute}
                onComplete={completeCase}
              />
            )}
            {currentView === "recovery" && (
              <div className="space-y-lg">
                <OpsSequenceSection />
                <ReportRecovery
                  state={state}
                  onTrustCheck={trustCheck}
                  onRoute={runRoute}
                  onComplete={completeCase}
                />
              </div>
            )}
            {currentView === "governance" && (
              <PilotGovernance
                state={state}
                onRoute={runRoute}
                onPilotApproved={(value) => dispatch({ type: "pilot_approved", value })}
                onComplete={completeCase}
              />
            )}
            {currentView === "realisation" && <BenefitRealisation state={state} />}
            {currentView === "gapFinder" && (
              <ValueGapFinder
                state={state}
                onRoute={runRoute}
                onComplete={completeCase}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <RightDecisionRail flows={state.flows} />
      <Footer />
    </div>
  );
}
