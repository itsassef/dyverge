/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TrendingDown, Zap, BarChart3, Info, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ImpactProps {
  onNext: () => void;
  onBack: () => void;
}

export function ImpactScreen({ onNext, onBack }: ImpactProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1280px] mx-auto px-margin-page py-stack-lg flex-grow flex flex-col"
    >
      <div className="flex flex-col lg:flex-row justify-between items-start gap-stack-lg mb-stack-lg">
        <div>
          <h1 className="font-display-xl text-primary mb-unit">Impact simulation.</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl">
            Modeling the outcome of reassigning 1 specialist to the review phase.
          </p>
        </div>
        <div className="bg-primary px-gutter py-stack-md flex flex-col items-center justify-center text-on-primary">
          <span className="font-label-caps uppercase text-[10px] mb-1">Projected Delivery</span>
          <span className="font-display-lg leading-tight">-2.4 Days</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter flex-grow">
        {/* Main Chart Visualization Placeholder */}
        <div className="lg:col-span-8 bg-white border border-outline-variant p-stack-lg flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-label-bold text-primary uppercase">Turnaround Forecast</h2>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-on-surface-variant/20" />
                <span className="text-xs font-label-bold uppercase">Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary" />
                <span className="text-xs font-label-bold uppercase">Simulated</span>
              </div>
            </div>
          </div>

          <div className="flex-grow flex items-end gap-2 h-64 border-b border-l border-outline-variant p-4">
            {/* Mock chart bars */}
            {[45, 50, 48, 52, 55, 60, 65, 70, 72, 75, 70, 65].map((val, i) => (
              <div key={i} className="flex-grow flex flex-col justify-end gap-1 group">
                <div 
                  className="w-full bg-on-surface-variant/10 group-hover:bg-on-surface-variant/20 transition-all" 
                  style={{ height: `${val}%` }} 
                />
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${val * 0.7}%` }}
                  className="w-full bg-primary" 
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4">
            <span className="text-[10px] font-label-caps uppercase">Week 01</span>
            <span className="text-[10px] font-label-caps uppercase">Week 06</span>
            <span className="text-[10px] font-label-caps uppercase">Week 12</span>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03]">
            <TrendingDown className="w-96 h-96" />
          </div>
        </div>

        {/* Impact Cards */}
        <div className="lg:col-span-4 flex flex-col gap-gutter">
          <div className="bg-surface-container-low border border-outline-variant p-stack-lg flex-grow">
            <Zap className="w-6 h-6 text-primary mb-stack-md" />
            <h3 className="font-headline-sm text-primary mb-2">Throughput Multiplier</h3>
            <p className="font-body-md text-on-surface-variant mb-6">Review capacity increases from 12 to 18 reports daily.</p>
            <div className="pt-6 border-t border-outline-variant/30">
              <div className="flex justify-between items-center">
                <span className="font-label-caps uppercase text-[10px]">Efficiency Gain</span>
                <span className="font-label-bold text-success">+33%</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low border border-outline-variant p-stack-lg flex-grow">
            <BarChart3 className="w-6 h-6 text-primary mb-stack-md" />
            <h3 className="font-headline-sm text-primary mb-2">Bottleneck Resolution</h3>
            <p className="font-body-md text-on-surface-variant mb-6">Probability of delay clusters dropping to 14% vs current 42%.</p>
            <div className="pt-6 border-t border-outline-variant/30">
              <div className="flex justify-between items-center">
                <span className="font-label-caps uppercase text-[10px]">Backlog Clearance</span>
                <span className="font-label-bold text-success">8 Days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 p-gutter bg-on-secondary text-on-secondary-container flex items-center gap-4 border border-outline-variant/40">
           <Info className="w-5 h-5 flex-shrink-0" />
           <p className="font-body-md italic font-medium">Simulation assumes standard deviation of input volume remains within +/- 8% of current rolling average.</p>
        </div>

        {/* Action Bar */}
        <div className="lg:col-span-12 flex justify-between items-center py-6 mt-8 border-t border-outline-variant">
          <button 
            onClick={onBack}
            className="border border-primary text-primary px-8 py-4 font-label-bold uppercase tracking-widest flex items-center gap-2 hover:bg-surface-container-low transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button 
            onClick={onNext}
            className="bg-primary text-on-primary px-8 py-4 font-label-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-800 transition-all active:scale-95"
          >
            Execute Plan <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
