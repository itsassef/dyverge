/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
"use client";

import { 
  LayoutDashboard, 
  FlaskConical, 
  Archive, 
  Users, 
  Settings, 
  Plus, 
  HelpCircle, 
  LogOut,
  Bell,
  Search,
  ChevronRight,
  ClipboardCheck,
  AlertTriangle,
  FileText,
  UserCheck,
  TrendingUp,
  ExternalLink,
  ChevronLeft,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  BarChart3,
  Dna,
  UserPlus,
  Handshake,
  Lightbulb,
  MousePointer2,
  Clock,
  History,
  Share2,
  Check,
  MessageSquare,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
// --- Shared Components ---

const TopNav = ({ currentScreen, onNavigate }: { currentScreen: string, onNavigate: (s: string) => void }) => (
  <nav className="fixed top-0 w-full z-50 h-16 bg-white border-b border-outline-variant/30 flex items-center justify-between px-8 font-heading text-sm antialiased">
    <div className="flex items-center gap-8">
      <span className="text-lg font-bold tracking-tight text-[#003b43]">Oncology Insights</span>
      <div className="hidden md:flex gap-6">
        {['Dashboard', 'Trials', 'Bio-Markers', 'Reports'].map((item) => (
          <button
            key={item}
            onClick={() => onNavigate(item)}
            className={`transition-colors relative py-1 cursor-pointer ${
              currentScreen === item 
                ? 'text-secondary font-bold' 
                : 'text-outline hover:text-on-surface'
            }`}
          >
            {item}
            {currentScreen === item && (
              <motion.div 
                layoutId="nav-underline"
                className="absolute bottom-[-20px] left-0 w-full h-[2px] bg-secondary"
              />
            )}
          </button>
        ))}
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className="hidden md:flex relative items-center">
        <Search className="absolute left-3 w-4 h-4 text-outline" />
        <input 
          className="pl-10 pr-4 py-1.5 bg-surface-container-low rounded-full text-xs w-64 border-none outline-none focus:ring-1 focus:ring-secondary/20" 
          placeholder="Search insights..."
        />
      </div>
      <button className="p-2 text-outline hover:bg-surface-container rounded-full transition-colors cursor-pointer">
        <Bell className="w-5 h-5" />
      </button>
      <button className="cursor-pointer rounded-full p-2 text-outline transition-colors hover:bg-surface-container">
        <Settings className="h-5 w-5" />
      </button>
      <div className="h-8 w-8 overflow-hidden rounded-full border border-outline-variant">
        <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
      </div>
    </div>
  </nav>
);

const SideNav = ({ currentScreen, onNavigate }: { currentScreen: string, onNavigate: (s: string) => void }) => (
  <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant/30 hidden lg:flex flex-col p-4 z-40">
    <div className="pt-20 mb-8 px-2">
      <h2 className="text-xl font-extrabold text-[#003b43] leading-tight">Clinical Serenity</h2>
      <p className="text-[10px] uppercase tracking-widest text-outline font-bold mt-1">Oncology Analytics</p>
    </div>
    <nav className="flex-1 space-y-1">
      {[
        { id: 'Dashboard', icon: LayoutDashboard, label: 'Home' },
        { id: 'Active Research', icon: FlaskConical, label: 'Active Research' },
        { id: 'Data Archive', icon: Archive, label: 'Data Archive' },
        { id: 'Patient Cohorts', icon: Users, label: 'Patient Cohorts' },
        { id: 'Settings', icon: Settings, label: 'Settings' },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all scale-95 active:scale-100 font-heading text-sm font-medium cursor-pointer ${
            currentScreen === item.id || (item.id === 'Dashboard' && currentScreen === 'Home')
              ? 'bg-secondary/10 text-secondary' 
              : 'text-[#40484a] hover:bg-white/50'
          }`}
        >
          <item.icon className="w-5 h-5" />
          {item.label}
        </button>
      ))}
    </nav>
    <div className="mt-auto space-y-1">
      <button 
        onClick={() => onNavigate('Options')}
        className="w-full bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 mb-4 hover:brightness-110 transition-all shadow-lg shadow-primary/10 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        New Analysis
      </button>
      <button className="w-full flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/50 rounded-lg transition-all font-heading text-sm font-medium cursor-pointer">
        <HelpCircle className="w-5 h-5" />
        Support
      </button>
      <button 
        onClick={() => onNavigate('Landing')}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-outline hover:text-on-surface hover:bg-white/50 rounded-lg transition-all font-heading text-sm font-medium cursor-pointer"
      >
        <LogOut className="w-5 h-5" />
        Sign Out
      </button>
    </div>
  </aside>
);

// --- Screen Components ---

const Landing = ({ onEnter }: { onEnter: () => void }) => (
  <main className="min-h-screen flex items-center justify-center clinical-gradient px-8 py-20 bg-surface">
    <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-20">
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3">
          <FlaskConical className="w-8 h-8 text-secondary" />
          <span className="font-heading text-xl font-bold text-primary">Oncology Insights</span>
        </div>
        <h1 className="text-4xl font-bold text-on-surface tracking-tight">Welcome to Dyverge</h1>
        <p className="text-lg text-on-surface-variant max-w-lg">
          Find patterns, decide what matters, and turn insight into value.
        </p>
        <div className="space-y-4 pt-4">
          <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline block">Select Your Perspective</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="flex items-center p-4 border-2 border-secondary bg-white rounded-2xl ambient-shadow text-left transition-all cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mr-4">
                <BarChart3 className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <div className="font-bold text-sm text-on-surface">Research Analyst</div>
                <div className="text-[11px] text-on-surface-variant font-medium">Data & Patterns</div>
              </div>
            </button>
            <button className="flex items-center p-4 border border-outline-variant bg-white/50 rounded-2xl hover:bg-white hover:border-secondary transition-all text-left cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center mr-4">
                <FileText className="w-5 h-5 text-outline" />
              </div>
              <div>
                <div className="font-bold text-sm text-outline">Clinical Lead</div>
                <div className="text-[11px] text-on-surface-variant font-medium">Outcomes & Care</div>
              </div>
            </button>
          </div>
        </div>
        <div className="pt-8">
          <button 
            onClick={onEnter}
            className="group flex items-center justify-center gap-3 bg-primary text-white px-12 py-4 rounded-full font-heading font-bold text-lg hover:bg-primary-container transition-all shadow-lg active:scale-95 cursor-pointer"
          >
            <span>Enter</span>
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="flex-1 w-full max-w-md hidden md:block">
        <div className="relative grid grid-cols-6 grid-rows-6 gap-3 h-96 w-full">
          <div className="absolute -inset-10 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="col-span-4 row-span-4 bg-white rounded-3xl overflow-hidden ambient-shadow border border-outline-variant/30">
            <img src="https://images.unsplash.com/photo-1579154235884-332c3f4621f9?auto=format&fit=crop&q=80&w=400" alt="Micro" className="w-full h-full object-cover opacity-90" />
          </div>
          <div className="col-span-2 row-span-2 bg-white p-4 rounded-3xl ambient-shadow border border-outline-variant/30 flex flex-col justify-between">
            <TrendingUp className="w-6 h-6 text-secondary" />
            <div>
              <div className="text-xl font-bold text-primary">94.2%</div>
              <div className="text-[10px] font-bold text-outline uppercase tracking-widest leading-none mt-1">Accuracy</div>
            </div>
          </div>
          <div className="col-span-2 row-span-2 bg-secondary text-white p-4 rounded-3xl ambient-shadow flex flex-col justify-between">
            <Archive className="w-6 h-6" />
            <div>
              <div className="text-lg font-bold">12.4k</div>
              <div className="text-[10px] font-bold opacity-80 uppercase tracking-widest leading-none mt-1">Nodes</div>
            </div>
          </div>
          <div className="col-span-4 row-span-2 bg-surface-container rounded-3xl border border-outline-variant/30 p-4 flex items-center justify-between">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-white border-2 border-white flex items-center justify-center text-[10px] font-bold text-on-surface">+4</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Research</div>
              <div className="text-xs text-on-surface-variant font-medium">Ph. III Trials</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
);

const DashboardView = ({ onNavigate }: { onNavigate: (s: string) => void }) => (
  <div className="max-w-6xl mx-auto space-y-12">
    <header>
      <div className="flex items-center gap-3 mb-2">
        <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
        <span className="text-[10px] font-bold text-error uppercase tracking-[0.2em]">Action Required</span>
      </div>
      <h1 className="text-4xl font-bold text-primary mb-3">What needs attention</h1>
      <p className="text-lg text-outline max-w-2xl font-light">
        High-priority clinical signals identified from multi-modal analysis. Review and acknowledge to refine research workflows.
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-8 bg-white rounded-2xl ambient-shadow p-6 border border-outline-variant/50 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
          <FlaskConical className="w-48 h-48" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-primary/5 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">High Priority</span>
              <span className="bg-surface-container text-outline px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Genomics</span>
            </div>
            <h3 className="text-3xl font-bold text-primary mb-6 max-w-md leading-tight">Lung cancer biomarker pattern emerging</h3>
            <div className="grid grid-cols-2 gap-4 mb-8 max-w-sm">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30">
                <p className="text-[10px] text-outline uppercase font-bold mb-1">Potential Value</p>
                <p className="text-xl font-bold text-primary">High</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30">
                <p className="text-[10px] text-outline uppercase font-bold mb-1">Confidence</p>
                <p className="text-xl font-bold text-primary">Medium-high</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              {[4, 5, 6].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Researcher" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-surface-container-low border-2 border-white flex items-center justify-center text-[10px] font-bold text-outline">+3</div>
            </div>
            <button 
              onClick={() => onNavigate('Bio-Markers')}
              className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-container transition-all group cursor-pointer"
            >
              Understand
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="md:col-span-4 bg-white rounded-2xl ambient-shadow p-6 border border-outline-variant/50 flex flex-col justify-between">
        <div>
          <Users className="w-8 h-8 text-secondary mb-4" />
          <h4 className="text-xl font-bold text-primary mb-2 leading-tight">Breast cancer cohort ready for review</h4>
          <p className="text-sm text-outline mb-6">Cohort 2A has reached clinical significance threshold for hormonal response markers.</p>
          <div className="flex gap-2">
            <span className="bg-surface-container text-outline px-2 py-1 rounded text-[10px] font-bold">Phase II</span>
            <span className="bg-surface-container text-outline px-2 py-1 rounded text-[10px] font-bold">Cohort 2A</span>
          </div>
        </div>
        <button className="w-full mt-6 py-2.5 border-2 border-secondary text-secondary rounded-xl font-bold hover:bg-secondary/5 transition-colors cursor-pointer">
          Review Cohort
        </button>
      </div>

      <div className="md:col-span-4 bg-white rounded-2xl ambient-shadow p-6 border border-outline-variant/50 flex flex-col justify-between">
        <div>
          <AlertTriangle className="w-8 h-8 text-error mb-4" />
          <h4 className="text-xl font-bold text-primary mb-2 leading-tight">Pancreatic dataset has missing fields</h4>
          <p className="text-sm text-outline mb-6">Validation failed for 12% of entries in the T-cell infiltration data sequence.</p>
          <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
            <div className="w-[88%] h-full bg-error" />
          </div>
        </div>
        <button className="w-full mt-6 py-2.5 border-2 border-outline-variant/50 text-outline rounded-xl font-bold hover:bg-surface-container transition-colors cursor-pointer">
          Resolve Missing Data
        </button>
      </div>

      <div className="md:col-span-8 bg-white rounded-2xl ambient-shadow p-6 border border-outline-variant/50 flex gap-6 items-center relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary/30" />
        <div className="w-24 h-24 bg-secondary-fixed rounded-2xl flex items-center justify-center flex-shrink-0">
          <TrendingUp className="w-12 h-12 text-secondary" />
        </div>
        <div className="flex-1">
          <h4 className="text-xl font-bold text-primary mb-1 leading-tight">Trial-matching insight not yet used</h4>
          <p className="text-sm text-outline mb-4 max-w-lg font-medium">AI matching algorithm suggests 14 patients for the new KRAS-inhibitor study based on historical biomarker profiles.</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-secondary font-bold text-sm">
              <UserCheck className="w-4 h-4" />
              14 Matches
            </div>
            <button className="text-secondary font-bold text-sm hover:underline flex items-center gap-1 cursor-pointer">
              View Suggestions
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <footer className="flex items-center justify-between border-t border-outline-variant/30 pt-6 text-outline">
      <div className="flex items-center gap-2 text-xs">
        <Clock className="w-4 h-4" />
        Last updated: 14 minutes ago via System Analyzer
      </div>
      <div className="flex gap-6">
        <button className="text-[10px] font-bold text-primary hover:text-secondary uppercase tracking-widest cursor-pointer">Export Log</button>
        <button className="text-[10px] font-bold text-primary hover:text-secondary uppercase tracking-widest cursor-pointer">Mark All as Read</button>
      </div>
    </footer>
  </div>
);

const BioMarkersView = ({ onNavigate }: { onNavigate: (s: string) => void }) => (
  <div className="max-w-6xl mx-auto space-y-12">
    <header>
      <h1 className="text-4xl font-bold text-primary mb-3">What is happening</h1>
      <p className="text-lg text-outline max-w-2xl font-light">
        A biomarker pattern is appearing across a group of lung cancer cases. We are observing consistent shifts in treatment response within this specific sub-cohort.
      </p>
    </header>

    <div className="grid grid-cols-12 gap-6 items-start">
      <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl ambient-shadow p-6 border border-outline-variant/50">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <FlaskConical className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-bold text-primary">Biomarker Expression Trend</h3>
          </div>
          <span className="bg-surface-container text-primary font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-widest">Real-time Data</span>
        </div>
        <div className="relative h-[400px] w-full bg-surface-container-low rounded-xl overflow-hidden flex items-center justify-center border border-outline-variant/30">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800')] bg-cover" />
          <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-md">
            <div className="flex gap-2 items-end h-48 w-full px-8">
              {[0.4, 0.5, 0.7, 1, 0.8, 0.6].map((h, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-sm transition-all ${i === 3 ? 'bg-secondary ring-4 ring-secondary-container h-full' : 'bg-primary opacity-50'}`}
                  style={{ height: `${h * 100}%` }}
                />
              ))}
            </div>
            <p className="text-[10px] font-bold text-outline text-center uppercase tracking-[0.2em]">Expression threshold exceeded in 18% of the cohort</p>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-6">
        <div className="bg-white rounded-2xl ambient-shadow p-6 border border-outline-variant/50 space-y-8">
          <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em]">Key Cohort Metrics</h4>
          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-surface-container-low pb-4">
              <div>
                <p className="text-xs text-outline font-medium mb-1">Cohort size</p>
                <p className="text-3xl font-bold text-primary">320 cases</p>
              </div>
              <Users className="w-8 h-8 text-outline-variant" />
            </div>
            <div className="flex justify-between items-end border-b border-surface-container-low pb-4">
              <div>
                <p className="text-xs text-outline font-medium mb-1">Pattern presence</p>
                <p className="text-3xl font-bold text-secondary">
                  18% <span className="text-sm font-normal text-outline">of cohort</span>
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-secondary" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em]">
                <span className="text-outline">Data completeness</span>
                <span className="text-primary">82%</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="w-[82%] h-full bg-primary" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary-container text-on-primary-container rounded-2xl p-6 ambient-shadow space-y-4">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-primary-fixed" />
            <h4 className="text-xl font-bold text-primary-fixed">Possible Use</h4>
          </div>
          <div className="flex gap-2">
            <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Cohort insight</span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Partner discussion</span>
          </div>
          <p className="text-sm opacity-80 leading-relaxed font-medium">
            These findings suggest a potential target for personalized immunotherapy protocols.
          </p>
        </div>

        <button 
          onClick={() => onNavigate('Reports')}
          className="w-full bg-white border-2 border-primary text-primary py-4 rounded-2xl font-bold hover:bg-primary hover:text-white transition-all group flex items-center justify-center gap-2 cursor-pointer"
        >
          Why does this matter?
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>

    <div className="flex flex-wrap gap-3">
      {[
        { icon: Archive, label: 'Lung Cancer Study 2024' },
        { icon: Dna, label: 'Biomarker Alpha-9' },
        { icon: ShieldCheck, label: 'Peer Reviewed' }
      ].map((chip) => (
        <div key={chip.label} className="bg-surface-container-low text-outline px-4 py-2 rounded-full flex items-center gap-2 border border-outline-variant/30 transition-colors hover:border-secondary cursor-default">
          <chip.icon className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{chip.label}</span>
        </div>
      ))}
    </div>
  </div>
);

const TrialsView = ({ onNavigate }: { onNavigate: (s: string) => void }) => (
  <div className="max-w-6xl mx-auto space-y-12">
    <header className="pt-2">
      <div className="flex items-center gap-3 mb-2 text-secondary font-bold text-[10px] uppercase tracking-[0.2em]">
        Research Analytics
      </div>
      <h1 className="text-4xl font-bold text-primary mb-3">Progress</h1>
      <p className="text-lg text-outline max-w-2xl font-light">
        Real-time tracking of data ingestion and preliminary oncology cohort validation phases.
      </p>
    </header>

    <div className="grid grid-cols-12 gap-8 items-start">
      <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl border border-outline-variant/50 ambient-shadow overflow-hidden">
        <div className="bg-surface-container-low/50 p-6 border-b border-outline-variant/50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-primary flex items-center gap-3">
            <ClipboardCheck className="w-6 h-6 text-secondary" />
            Milestone Checklist
          </h3>
          <span className="bg-secondary-fixed text-primary font-bold text-[10px] px-4 py-1.5 rounded-full uppercase tracking-widest">4 Tasks Tracked</span>
        </div>
        <div className="divide-y divide-outline-variant/30">
          {[
            { icon: Users, title: 'cohort definition confirmed', desc: 'Validated against clinical protocol v4.2', status: 'On track', color: 'green' },
            { icon: AlertTriangle, title: '26 missing fields flagged', desc: 'Requires source data re-verification', status: 'At risk', color: 'orange' },
            { icon: FileText, title: 'pattern summary drafted', desc: 'Automated synthesis of biomarkers', status: 'On track', color: 'green' },
            { icon: Search, title: 'reviewer assigned', desc: 'Dr. Aris Thorne (Chief Pathologist)', status: 'Delayed', color: 'slate' },
          ].map((item, i) => (
            <div key={i} className="p-6 flex items-center justify-between group hover:bg-surface-container-low/30 transition-colors">
              <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  item.color === 'green' ? 'bg-secondary/10 text-secondary' : 
                  item.color === 'orange' ? 'bg-error-container/50 text-error' : 'bg-surface-container text-outline'
                }`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary capitalize">{item.title}</h4>
                  <p className="text-[11px] text-outline mt-1 font-medium">{item.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-[0.15em] ${
                  item.color === 'green' ? 'bg-green-50 text-green-700 border-green-100' : 
                  item.color === 'orange' ? 'bg-orange-50 text-orange-700 border-orange-100' : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    item.color === 'green' ? 'bg-green-600' : 
                    item.color === 'orange' ? 'bg-orange-600' : 'bg-slate-400'
                  }`} />
                  {item.status}
                </div>
                <ChevronRight className="w-5 h-5 text-outline opacity-0 group-hover:opacity-100 transition-all cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 bg-surface-container-low/30 flex justify-end">
          <button 
            onClick={() => onNavigate('Decision')}
            className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-primary/10 cursor-pointer"
          >
            → Review result
          </button>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-4 space-y-8">
        <div className="bg-white rounded-2xl border border-outline-variant/50 p-6 ambient-shadow">
          <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-6">Global Status</h4>
          <div className="flex items-end gap-3 mb-6">
            <span className="text-5xl font-bold text-primary">78%</span>
            <span className="text-xs font-black text-green-600 mb-1.5 leading-none uppercase tracking-widest">+5% from yesterday</span>
          </div>
          <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden mb-8">
            <div className="w-[78%] h-full bg-secondary" />
          </div>
          <div className="space-y-4">
            {[
              { label: 'Data Integrity', value: 'EXCELLENT', color: 'text-secondary' },
              { label: 'Compliance Check', value: 'PASSED', color: 'text-secondary' },
              { label: 'ETA Completion', value: '3 DAYS', color: 'text-primary' },
            ].map(row => (
              <div key={row.label} className="flex justify-between items-center text-sm">
                <span className="font-medium text-outline">{row.label}</span>
                <span className={`font-black tracking-widest uppercase text-[10px] ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary-container rounded-2xl overflow-hidden relative h-64 group cursor-pointer shadow-xl" onClick={() => onNavigate('Reports')}>
          <div className="absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-700 bg-[url('https://images.unsplash.com/photo-1532187875462-d99c8ed20321?auto=format&fit=crop&q=80&w=400')]" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
          <div className="relative z-10 p-6 flex flex-col h-full justify-end">
            <span className="bg-secondary-container text-secondary px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest w-fit mb-3">Deep Insights</span>
            <h4 className="text-2xl font-bold text-white mb-2 leading-tight">Genomic Pattern Summary</h4>
            <p className="text-xs text-white/70 mb-5 font-medium leading-relaxed">Review the latest auto-drafted findings for Cohort B-12.</p>
            <div className="flex items-center gap-1 font-black text-[10px] text-white uppercase tracking-[0.2em] group">
              View Detailed Scan
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border-l-4 border-secondary p-5 ambient-shadow flex items-start gap-4">
          <div className="w-10 h-10 bg-secondary-fixed rounded-full flex items-center justify-center shrink-0">
            <History className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <p className="text-sm font-bold text-primary mb-1">Last update 22m ago</p>
            <p className="text-xs text-outline leading-relaxed font-medium">Clinical reviewer Dr. Thorne started reviewing 'Pattern Summary Draft'.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ReportsView = ({ onNavigate }: { onNavigate: (s: string) => void }) => (
  <div className="max-w-5xl mx-auto space-y-12">
    <header>
      <div className="flex items-center gap-2 mb-2 text-secondary font-bold text-[10px] uppercase tracking-[0.2em]">
        <FileText className="w-4 h-4" />
        Clinical Report • Finalized
      </div>
      <h1 className="text-4xl font-bold text-primary mb-3 tracking-tight">Research Summary</h1>
      <p className="text-lg text-outline font-light">Internal review of molecular profiling and cohort alignment.</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-8 bg-white p-8 rounded-2xl border border-outline-variant/30 ambient-shadow space-y-8">
        <div className="flex items-start gap-6">
          <div className="bg-primary/5 p-3 rounded-xl border border-primary/10">
            <FlaskConical className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-primary">What we found</h3>
            <p className="text-on-surface-variant leading-relaxed font-light">
              A recurring biomarker pattern appeared in lung cancer cases, specifically localized within the EGFR variant clusters. Initial telemetry indicates a 14% higher prevalence in the current cohort compared to historical baseline data from Q3.
            </p>
          </div>
        </div>
        <div className="flex gap-12 pt-8 border-t border-surface-container-low">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-outline uppercase tracking-[0.2em] mb-2">Affected Cases</span>
            <span className="text-2xl font-bold text-primary">1,240 Samples</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-outline uppercase tracking-[0.2em] mb-2">Confidence</span>
            <span className="text-2xl font-bold text-secondary">98.2% Accurate</span>
          </div>
        </div>
      </div>

      <div className="md:col-span-4 bg-primary text-white p-8 rounded-2xl flex flex-col justify-between shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <CheckCircle2 className="w-48 h-48" />
        </div>
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-8 border border-white/10">Phase: Validation</span>
          <h4 className="text-2xl font-bold text-white mb-3">Analysis Complete</h4>
          <p className="text-white/70 text-sm leading-relaxed font-light">All computational models have successfully converged on the detected pattern.</p>
        </div>
        <div className="relative z-10 pt-10">
          <div className="w-full h-1.5 bg-white/10 rounded-full mb-3">
            <div className="w-[80%] h-full bg-secondary-fixed shadow-[0_0_10px_rgba(124,246,236,0.3)] rounded-full" />
          </div>
          <span className="text-[10px] font-black opacity-60 uppercase tracking-widest">80% Review Progression</span>
        </div>
      </div>

      <div className="md:col-span-6 bg-white p-6 rounded-2xl border border-outline-variant/30 ambient-shadow flex items-start gap-5">
        <div className="bg-secondary/10 p-3 rounded-xl border border-secondary/10">
          <Lightbulb className="w-6 h-6 text-secondary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary mb-2">Why it matters</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed font-light">
            This identification may support cohort insight, partner discussion, or deeper research into targeted therapies. It bridges the gap between raw genomic data and clinical actionability for upcoming trials.
          </p>
        </div>
      </div>

      <div className="md:col-span-6 bg-white p-6 rounded-2xl border border-outline-variant/30 ambient-shadow flex items-start gap-5">
        <div className="bg-primary/5 p-3 rounded-xl border border-primary/10">
          <ClipboardCheck className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary mb-4">What we did</h3>
          <ul className="space-y-4">
            {[
              'Defined the cohort parameters',
              'Checked missing fields in data archive',
              'Prepared a detailed insight note',
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-sm text-on-surface-variant font-light">
                <CheckCircle2 className="w-4 h-4 text-secondary fill-secondary/5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="md:col-span-12 h-96 rounded-2xl overflow-hidden relative group shadow-2xl">
        <img src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=1200" alt="Viz" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent flex items-end p-10">
          <div className="text-white">
            <span className="text-[10px] font-black text-secondary-fixed uppercase tracking-[0.3em] mb-3 block">Visual Evidence</span>
            <h4 className="text-4xl font-bold tracking-tight">Molecular Pattern Mapping</h4>
          </div>
        </div>
      </div>

      <div className="md:col-span-6 bg-surface-container-low p-6 rounded-2xl border border-outline-variant/30 flex items-start gap-5">
        <div className="bg-primary/5 p-3 rounded-xl">
          <TrendingUp className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-primary mb-2">What changed</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed font-light">
            The pattern is now ready for review and potential external use. We have transitioned from raw data isolation to a structured insight package that meets institutional compliance standards for sharing.
          </p>
        </div>
      </div>

      <div className="md:col-span-6 bg-secondary/5 p-6 rounded-2xl border border-secondary/20 flex items-start gap-5">
        <div className="bg-secondary/10 p-3 rounded-xl shrink-0">
          <Archive className="w-6 h-6 text-secondary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary mb-2 whitespace-nowrap">What next</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed font-light mb-6">
            Validate with a wider cohort and decide whether to package it for partners. A multi-site verification is scheduled for next month to ensure geographic consistency.
          </p>
          <button 
            onClick={() => onNavigate('Options')}
            className="bg-primary text-white font-black text-[10px] uppercase tracking-[0.25em] px-8 py-4 rounded-xl hover:brightness-110 transition-all flex items-center gap-3 shadow-xl shadow-primary/20 cursor-pointer"
          >
            Initiate Validation Flow
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>

    <footer className="flex flex-col md:flex-row items-center justify-between gap-8 border-t border-outline-variant/30 pt-10 pb-16">
      <div className="flex items-center gap-6">
        <div className="flex -space-x-4">
          {[7, 8].map(i => (
            <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} alt="Board" className="w-12 h-12 rounded-full border-4 border-white shadow-sm" />
          ))}
        </div>
        <span className="text-[10px] font-black text-outline uppercase tracking-[0.2em]">Approved by Medical Board</span>
      </div>
      <div className="flex gap-4">
        <button className="px-10 py-3.5 border-2 border-outline-variant/30 text-primary font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-surface-container transition-all cursor-pointer">
          Download PDF
        </button>
        <button className="px-10 py-3.5 bg-secondary text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:brightness-110 transition-all flex items-center gap-3 shadow-xl shadow-secondary/20 cursor-pointer">
          <Share2 className="w-4 h-4" />
          Share Report
        </button>
      </div>
    </footer>
  </div>
);

const OptionsView = ({ onNavigate }: { onNavigate: (s: string) => void }) => (
  <div className="max-w-6xl mx-auto space-y-12">
    <header>
      <nav className="flex items-center gap-2 text-outline font-black text-[10px] uppercase tracking-[0.2em] mb-4">
        <span onClick={() => onNavigate('Active Research')} className="hover:text-primary cursor-pointer transition-colors">Active Research</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-primary-container">Workflow Selection</span>
      </nav>
      <h1 className="text-4xl font-bold text-primary mb-3">Options</h1>
      <p className="text-lg text-outline max-w-2xl font-light">
        Based on the current data synthesis, select the most effective pathway for the research cohort.
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { label: 'Internal Path', title: 'Build a cohort insight note', gain: 'quick internal use', effort: 1, icon: FileText, sub: 'low' },
        { label: 'External Path', title: 'Prepare partner lab insight', gain: 'external value', effort: 2, icon: FlaskConical, sub: 'medium' },
        { label: 'Validation Path', title: 'Flag for deeper research review', gain: 'stronger validation', effort: 2, icon: TrendingUp, sub: 'medium', recommended: true },
      ].map((opt, i) => (
        <div key={i} className={`group bg-white p-8 rounded-2xl border flex flex-col justify-between ambient-shadow transition-all relative overflow-hidden cursor-pointer ${opt.recommended ? 'border-2 border-primary ring-8 ring-primary/5' : 'border-outline-variant/30 hover:border-primary/50'}`}>
          {opt.recommended && (
            <div className="absolute top-0 right-0">
              <div className="bg-primary text-white text-[9px] font-black px-8 py-2.5 transform rotate-45 translate-x-6 -translate-y-1 uppercase tracking-[0.3em]">Recommended</div>
            </div>
          )}
          <div className="mb-12">
            <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-10 ${opt.recommended ? 'bg-primary text-white' : 'bg-surface-container text-primary'}`}>
              {opt.label}
            </span>
            <div className="p-4 bg-surface-container-low rounded-2xl w-fit mb-8 opacity-40 group-hover:opacity-100 transition-opacity">
              <opt.icon className={`w-8 h-8 ${opt.recommended ? 'text-primary' : 'text-outline'}`} />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-10 pr-4 leading-tight">{opt.title}</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                <span className="text-outline">Gain</span>
                <span className="text-primary">{opt.gain}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                <span className="text-outline">Effort</span>
                <div className="flex items-center gap-1.5">
                  <div className={`h-1.5 w-6 rounded-full ${opt.effort >= 1 ? 'bg-secondary' : 'bg-surface-container'}`} />
                  <div className={`h-1.5 w-6 rounded-full ${opt.effort >= 2 ? 'bg-secondary' : 'bg-surface-container'}`} />
                  <div className={`h-1.5 w-6 rounded-full ${opt.effort >= 3 ? 'bg-secondary' : 'bg-surface-container'}`} />
                  <span className="text-secondary ml-3 lowercase font-bold tracking-normal">{opt.sub}</span>
                </div>
              </div>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('Decision')}
            className={`w-full py-4.5 rounded-xl font-black uppercase tracking-[0.25em] text-[10px] flex items-center justify-center gap-3 transition-all cursor-pointer ${opt.recommended ? 'bg-primary text-white hover:brightness-110 shadow-lg shadow-primary/20' : 'bg-surface-container-low text-primary hover:bg-primary hover:text-white'}`}
          >
            Choose next step
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      ))}
    </div>

    <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className="md:col-span-8 bg-surface-container-low rounded-2xl p-8 border border-outline-variant/30 flex gap-8 items-start">
        <div className="w-14 h-14 bg-white rounded-2xl ambient-shadow flex items-center justify-center shrink-0 border border-outline-variant/20">
          <HelpCircle className="w-7 h-7 text-primary" />
        </div>
        <div className="space-y-2">
          <h4 className="text-lg font-bold text-primary">Impact Summary</h4>
          <p className="text-on-surface-variant leading-relaxed font-light">
            The current cohort demonstrates a 14% higher response rate to targeted immunotherapy. Moving forward with validation will secure the dataset for upcoming peer review submissions.
          </p>
        </div>
      </div>
      <div className="md:col-span-4 bg-primary text-white rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
        <div className="relative z-10">
          <span className="text-[10px] font-black opacity-60 uppercase tracking-[0.2em] block mb-2">Time to Completion</span>
          <div className="text-4xl font-bold tracking-tight">14-20 Days</div>
        </div>
        <div className="relative z-10 mt-8 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em]">
          <Clock className="w-5 h-5 text-secondary-container" />
          Est. Processing Time
        </div>
        <Clock className="absolute -right-12 -bottom-12 w-56 h-56 opacity-[0.04] rotate-12" />
      </div>
    </section>
  </div>
);

const DecisionView = () => (
  <div className="max-w-6xl mx-auto space-y-12">
    <header>
      <div className="flex items-center gap-3 mb-4 text-[10px] font-bold text-outline uppercase tracking-[0.2em]">
        RESEARCH WORKFLOW
        <ChevronRight className="w-4 h-4" />
        <span className="text-primary">DECISION POINT</span>
      </div>
      <h1 className="text-4xl font-bold text-primary">Decision</h1>
    </header>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white rounded-2xl p-8 border border-outline-variant/50 ambient-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
            <span className="bg-secondary/10 text-secondary px-5 py-2 rounded-full text-[10px] font-black flex items-center gap-2 uppercase tracking-widest border border-secondary/20">
              <CheckCircle2 className="w-4 h-4 fill-secondary" />
              Confirmed Action
            </span>
          </div>
          <div className="flex flex-col gap-8 max-w-2xl">
            <div className="flex items-center gap-5 text-primary">
              <div className="bg-primary/5 p-4 rounded-xl">
                <FileText className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold leading-tight">Prepare a cohort insight note for internal and partner review</h2>
            </div>
            <p className="text-lg text-on-surface-variant font-light leading-relaxed">
              This action initiates the formal documentation of the Stage IV lung cancer cohort findings. The finalized note will serve as the evidentiary basis for the upcoming Q4 clinical strategy meeting.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-8 border-t border-surface-container-low">
              {[
                { label: 'EXPECTED OUTCOME', value: 'Clear insight ready for discussion' },
                { label: 'OWNER', value: 'Research Analyst', icon: Users },
                { label: 'REVIEW DATE', value: 'Friday (3 days remaining)', highlighted: true, icon: Calendar },
                { label: 'SUPPORT NEEDED', value: 'Data quality check', subIcon: CheckCircle2 },
              ].map(item => (
                <div key={item.label} className="space-y-1.5 text-xs">
                  <span className="font-bold text-outline uppercase tracking-widest">{item.label}</span>
                  <div className={`flex items-center gap-2 ${item.highlighted ? 'text-error font-black' : 'text-on-surface font-bold'}`}>
                    {item.icon && <item.icon className="w-4 h-4" />}
                    {item.subIcon && <item.subIcon className="w-4 h-4 text-secondary" />}
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4">
            <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-primary/20 cursor-pointer">
              Move to action
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-outline-variant/50 text-primary px-10 py-4 rounded-xl font-bold hover:bg-surface-container transition-all cursor-pointer">
              Modify Decision
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="bg-white p-5 rounded-2xl border border-outline-variant/30 flex gap-5 items-center">
            <div className="w-12 h-12 bg-surface-container rounded-xl flex items-center justify-center shrink-0">
              <History className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-primary">Audit Trail</h4>
              <p className="text-outline text-xs mt-1">Decision logged by Dr. Aris Thorne at 09:42 AM</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-outline-variant/30 flex gap-5 items-center">
            <div className="w-12 h-12 bg-surface-container rounded-xl flex items-center justify-center shrink-0">
              <Share2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-primary">Partner Access</h4>
              <p className="text-outline text-xs mt-1">External partners from BioGen Lab notified</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-4 space-y-8">
        <div className="bg-primary-container p-6 rounded-2xl border border-primary relative overflow-hidden shadow-xl">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3 text-on-primary-container font-black text-[10px] uppercase tracking-[0.2em]">
              <Lightbulb className="w-5 h-5" />
              Research Context
            </div>
            <h3 className="text-xl font-bold text-primary-fixed">Cohort Readiness</h3>
            <p className="text-on-primary-container/80 text-sm leading-relaxed">
              The Phase II trial cohort has reached 94% data completeness. Moving to the insight note phase is timely and highly recommended.
            </p>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex justify-between items-center mb-2.5 text-xs font-bold uppercase tracking-widest text-on-primary-container">
                <span>Data Integrity</span>
                <span className="text-secondary-fixed">94%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-secondary-fixed shadow-[0_0_10px_rgba(124,246,236,0.5)]" style={{ width: '94%' }} />
              </div>
            </div>
          </div>
          <FlaskConical className="absolute -bottom-12 -right-12 w-48 h-48 text-white/5 rotate-12" />
        </div>

        <div className="bg-white p-6 rounded-2xl border border-outline-variant/50 ambient-shadow space-y-6">
          <h3 className="text-xl font-bold text-primary">Involved Stakeholders</h3>
          <div className="space-y-5">
            {[
              { name: 'Dr. Elena Rodriguez', role: 'Chief Investigator', active: true },
              { name: 'Marcus Vane', role: 'Lead Bio-Statistician', active: true },
            ].map((s, i) => (
              <div key={s.name} className="flex items-center gap-4">
                <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Hike" className="w-10 h-10 rounded-full border-2 border-surface-container" />
                <div className="flex-1">
                  <p className="font-bold text-primary text-sm">{s.name}</p>
                  <p className="text-[10px] text-outline font-bold uppercase tracking-widest">{s.role}</p>
                </div>
                {s.active && <div className="w-2 h-2 bg-secondary rounded-full shadow-[0_0_8px_rgba(0,106,101,0.5)]" />}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl border-2 border-dashed border-outline-variant/30 bg-surface-container-low/50 flex items-center justify-between group cursor-pointer hover:bg-white transition-all">
          <div className="flex items-center gap-4">
            <HelpCircle className="w-6 h-6 text-primary" />
            <span className="font-bold text-primary text-sm">Need assistance?</span>
          </div>
          <button className="text-secondary font-black text-[10px] uppercase tracking-widest hover:underline cursor-pointer">Get Help</button>
        </div>
      </aside>
    </div>

    <div className="fixed bottom-8 right-8 flex flex-col gap-4 items-end">
      <AnimatePresence>
        <motion.div 
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="bg-white p-5 rounded-2xl ambient-shadow border border-outline-variant/30 hidden md:block max-w-[280px]"
        >
          <div className="flex gap-2">
            <MessageSquare className="w-4 h-4 text-secondary shrink-0 mt-1" />
            <p className="text-xs text-on-surface-variant leading-relaxed italic">
              "The decision to move to insight notes now aligns with the protocol's week 12 milestones." — <span className="font-black text-secondary not-italic uppercase tracking-widest text-[9px]">System AI</span>
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
      <button className="w-14 h-14 bg-secondary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all shadow-secondary/30 cursor-pointer">
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  </div>
);

// --- Content Wrapper for Animation ---

const ViewWrapper = ({ children, screenKey }: { children: React.ReactNode, screenKey: string }) => (
  <motion.div
    key={screenKey}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }} // Quaternionic-like ease
  >
    {children}
  </motion.div>
);

// --- Main App Component ---

export default function AnalystApp() {
  const [screen, setScreen] = useState('Landing');

  const renderContent = () => {
    switch (screen) {
      case 'Landing': return <Landing onEnter={() => setScreen('Dashboard')} />;
      case 'Dashboard': return <ViewWrapper screenKey="Dashboard"><DashboardView onNavigate={setScreen} /></ViewWrapper>;
      case 'Bio-Markers': return <ViewWrapper screenKey="Bio-Markers"><BioMarkersView onNavigate={setScreen} /></ViewWrapper>;
      case 'Trials': return <ViewWrapper screenKey="Trials"><TrialsView onNavigate={setScreen} /></ViewWrapper>;
      case 'Reports': return <ViewWrapper screenKey="Reports"><ReportsView onNavigate={setScreen} /></ViewWrapper>;
      case 'Options': return <ViewWrapper screenKey="Options"><OptionsView onNavigate={setScreen} /></ViewWrapper>;
      case 'Decision': return <ViewWrapper screenKey="Decision"><DecisionView /></ViewWrapper>;
      case 'Active Research': return <ViewWrapper screenKey="Trials"><TrialsView onNavigate={setScreen} /></ViewWrapper>;
      case 'Home': return <ViewWrapper screenKey="Dashboard"><DashboardView onNavigate={setScreen} /></ViewWrapper>;
      default: return <ViewWrapper screenKey="Dashboard"><DashboardView onNavigate={setScreen} /></ViewWrapper>;
    }
  };

  if (screen === 'Landing') return renderContent();

  return (
    <div className="min-h-screen bg-surface selection:bg-secondary/20 font-sans selection:text-white">
      <TopNav currentScreen={screen} onNavigate={setScreen} />
      <SideNav currentScreen={screen} onNavigate={setScreen} />
      <main className="lg:ml-64 pt-24 pb-20 px-4 md:px-8">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
}
