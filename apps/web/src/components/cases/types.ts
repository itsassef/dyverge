import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  BarChart3,
  Package,
  FlaskConical,
  Gavel,
  TrendingUp,
  FileText,
  HelpCircle,
  Settings,
  Shield,
  Microscope,
  Activity,
} from "lucide-react";

export type ViewType =
  | "overview"
  | "boundary"
  | "labSignals"
  | "recovery"
  | "gapFinder"
  | "productisation"
  | "labs"
  | "governance"
  | "realisation"
  | "brief";

export interface NavItem {
  id: ViewType;
  label: string;
  icon: LucideIcon;
  category: "lifecycle" | "system";
}

/** Ordering aligned to TASD PDF — Oncode Dyverge “single journey”. */
export const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Value overview",
    icon: LayoutDashboard,
    category: "lifecycle",
  },
  {
    id: "boundary",
    label: "Boundary clarity",
    icon: Shield,
    category: "lifecycle",
  },
  {
    id: "labSignals",
    label: "Lab signal to result",
    icon: Microscope,
    category: "lifecycle",
  },
  {
    id: "recovery",
    label: "Report recovery",
    icon: BarChart3,
    category: "lifecycle",
  },
  {
    id: "gapFinder",
    label: "Value gap finder",
    icon: Activity,
    category: "lifecycle",
  },
  {
    id: "productisation",
    label: "OTKP / OBPP priority",
    icon: Package,
    category: "lifecycle",
  },
  { id: "labs", label: "Partner readiness", icon: FlaskConical, category: "lifecycle" },
  {
    id: "governance",
    label: "Pilot governance",
    icon: Gavel,
    category: "lifecycle",
  },
  {
    id: "realisation",
    label: "Benefit realisation",
    icon: TrendingUp,
    category: "lifecycle",
  },
  { id: "brief", label: "Management brief", icon: FileText, category: "lifecycle" },
];

export const SYSTEM_NAV: NavItem[] = [
  { id: "overview", label: "Support", icon: HelpCircle, category: "system" },
  { id: "overview", label: "Settings", icon: Settings, category: "system" },
];
