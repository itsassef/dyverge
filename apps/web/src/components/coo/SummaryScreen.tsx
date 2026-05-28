/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, Share2, Printer, ArrowRight, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

interface SummaryProps {
  onRestart: () => void;
}

export function SummaryScreen({ onRestart }: SummaryProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1280px] mx-auto px-margin-page py-stack-lg flex-grow flex flex-col"
    >
      <div className="bg-primary p-gutter md:p-stack-lg text-on-primary flex flex-col md:flex-row justify-between items-center gap-stack-lg mb-stack-lg">
        <div className="flex items-center gap-6">
          <div className="bg-white/20 p-4 rounded-full">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <div>
            <h1 className="font-display-xl leading-tight">Intervention Live.</h1>
            <p className="font-body-lg opacity-80 uppercase tracking-widest text-xs font-bold">Optimization Cycle #742 Launched</p>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button className="flex-grow md:flex-grow-0 border border-white/30 p-4 hover:bg-white/10 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="flex-grow md:flex-grow-0 border border-white/30 p-4 hover:bg-white/10 transition-colors">
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter flex-grow">
        <div className="lg:col-span-8 bg-white border border-outline-variant p-stack-lg">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-outline-variant">
            <h2 className="font-label-bold text-primary uppercase">Executive Summary</h2>
            <span className="text-[10px] font-label-caps text-outline uppercase">Report generated May 18, 2024</span>
          </div>

          <div className="space-y-stack-lg">
            <div>
              <h3 className="font-headline-sm text-primary mb-2 italic">The Objective</h3>
              <p className="font-body-md text-on-surface-variant leading-relaxed">
                Reduce breast cancer report turnaround time from 10 days to 7 days by optimizing the post-analysis review phase.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
              <div className="p-gutter bg-surface-container-low border-l-4 border-primary">
                <h4 className="font-label-caps text-[10px] uppercase text-outline mb-1">Key Action</h4>
                <p className="font-body-md font-bold">Shift 1 FTE to Review Division</p>
              </div>
              <div className="p-gutter bg-surface-container-low border-l-4 border-primary">
                <h4 className="font-label-caps text-[10px] uppercase text-outline mb-1">Primary Metric</h4>
                <p className="font-body-md font-bold">-2.4 Days Turnaround</p>
              </div>
            </div>

            <div>
              <h3 className="font-headline-sm text-primary mb-2 italic">Impact Timeline</h3>
              <div className="space-y-4 mt-4">
                {[
                  { time: 'T+24 Hours', event: 'Resource allocation updated in payroll and scheduling.' },
                  { time: 'T+72 Hours', event: 'Backlog in Reporting Division projected to decrease by 15%.' },
                  { time: 'T+7 Days', event: 'Stabilized average turnaround time expected at 7.6 days.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <span className="font-mono text-xs text-primary bg-primary/5 px-2 py-1 min-w-[100px] text-center">{item.time}</span>
                    <span className="font-body-md text-on-surface-variant">{item.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-gutter">
           <div className="bg-white border border-outline-variant p-stack-lg flex-grow flex flex-col items-center justify-center text-center">
              <TrendingDown className="w-16 h-16 text-primary mb-stack-md" />
              <h3 className="font-headline-sm text-primary mb-2">Efficiency Realized</h3>
              <p className="font-display-lg text-primary">82%</p>
              <p className="font-body-md text-on-surface-variant max-w-xs">
                Probability of reaching target turnaround within the first optimization window.
              </p>
           </div>
           
           <button 
             onClick={onRestart}
             className="w-full border border-primary text-primary py-6 px-12 font-label-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-surface-container-low transition-all active:scale-[0.98]"
           >
              Done - Return Home <ArrowRight className="w-4 h-4" />
           </button>
        </div>
      </div>
    </motion.div>
  );
}
