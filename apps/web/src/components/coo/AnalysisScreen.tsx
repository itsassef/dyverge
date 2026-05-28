/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FlaskConical, Microscope, ShieldCheck, Send, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface AnalysisProps {
  onNext: () => void;
  onBack: () => void;
}

export function AnalysisScreen({ onNext, onBack }: AnalysisProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1280px] mx-auto px-margin-page py-stack-lg flex-grow flex flex-col"
    >
      <div className="mb-stack-lg">
        <h1 className="font-display-xl text-primary mb-unit">What is happening.</h1>
        <p className="font-body-lg text-on-surface-variant max-w-2xl">Breast cancer reports are taking 3 days longer than target.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter flex-grow">
        {/* Turnaround Comparison Card */}
        <div className="md:col-span-8 bg-white border border-outline-variant p-stack-lg flex flex-col justify-center">
          <div className="flex justify-between items-start mb-stack-lg">
            <h2 className="font-label-bold text-label-bold uppercase text-outline">Performance Gap</h2>
            <span className="bg-error-container text-on-error-container text-label-caps py-1 px-3 rounded-full">+3 Days Deviation</span>
          </div>
          
          <div className="flex flex-col gap-unit">
            <div className="flex items-end justify-between border-b border-surface-container pb-unit">
              <div>
                <p className="font-label-caps text-label-caps text-outline mb-1 uppercase">Target Turnaround</p>
                <p className="font-display-lg text-on-surface">7 Days</p>
              </div>
              <div className="text-right">
                <p className="font-label-caps text-label-caps text-outline mb-1 uppercase">Current State</p>
                <p className="font-display-lg text-error">10 Days</p>
              </div>
            </div>

            <div className="relative h-12 bg-surface-container-low mt-stack-md flex items-center">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '70%' }}
                className="absolute left-0 top-0 h-full bg-primary" 
              />
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '30%' }}
                transition={{ delay: 0.3 }}
                className="absolute left-[70%] top-0 h-full bg-error" 
              />
              <div className="absolute left-[70%] -top-2 h-[calc(100%+16px)] w-px bg-on-surface z-10" />
              <span className="absolute left-[70%] -top-6 -translate-x-1/2 font-label-bold text-label-bold whitespace-nowrap">TARGET (7d)</span>
            </div>
            
            <div className="flex justify-between mt-unit">
              <span className="font-label-caps text-outline uppercase">0 Days</span>
              <span className="font-label-caps text-outline uppercase">14 Days</span>
            </div>
          </div>
        </div>

        {/* Affected Cases Card */}
        <div className="md:col-span-4 bg-white border border-outline-variant p-stack-lg flex flex-col justify-between">
          <div>
            <h2 className="font-label-bold text-label-bold uppercase text-outline mb-stack-md">Affected Volume</h2>
            <p className="font-display-xl text-primary">42</p>
            <p className="font-body-md text-on-surface-variant">Active cases exceeding the critical 7-day threshold this month.</p>
          </div>
          <div className="pt-stack-md">
            <div className="h-1 w-full bg-surface-container-highest overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '66%' }}
                className="h-1 bg-primary" 
              />
            </div>
            <p className="font-label-caps text-outline mt-unit uppercase">88th Percentile of Delay Severity</p>
          </div>
        </div>

        {/* Delay Point Card */}
        <div className="md:col-span-12 bg-white border border-outline-variant overflow-hidden">
          <div className="p-stack-lg flex flex-col md:flex-row items-center gap-stack-lg">
            <div className="w-full md:w-1/3">
              <h2 className="font-label-bold text-label-bold uppercase text-outline mb-unit">Critical Delay Point</h2>
              <h3 className="font-headline-md text-primary mb-stack-sm">Final Review Stage</h3>
              <p className="font-body-md text-on-surface-variant">92% of the cumulative 3-day delay is localized within the pathology validation and signature workflow.</p>
            </div>
            
            <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-unit">
              <div className="p-stack-md bg-surface-container-low border border-outline-variant/30 text-center flex flex-col items-center">
                <FlaskConical className="w-5 h-5 text-outline mb-2" />
                <p className="font-label-caps text-outline uppercase">Intake</p>
                <p className="font-label-bold text-on-surface">OK</p>
              </div>
              <div className="p-stack-md bg-surface-container-low border border-outline-variant/30 text-center flex flex-col items-center">
                <Microscope className="w-5 h-5 text-outline mb-2" />
                <p className="font-label-caps text-outline uppercase">Analysis</p>
                <p className="font-label-bold text-on-surface">OK</p>
              </div>
              <div className="p-stack-md bg-error-container border border-error/20 text-center flex flex-col items-center">
                <ShieldCheck className="w-5 h-5 text-error mb-2 fill-error/20" />
                <p className="font-label-caps text-error uppercase">Review</p>
                <p className="font-label-bold text-error">DELAYED</p>
              </div>
              <div className="p-stack-md bg-surface-container-low border border-outline-variant/30 text-center opacity-50 flex flex-col items-center">
                <Send className="w-5 h-5 text-outline mb-2" />
                <p className="font-label-caps text-outline uppercase">Dispatch</p>
                <p className="font-label-bold text-on-surface">PENDING</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar/Footer - Absolute for mobile-style feel if needed, but here simple flex */}
        <div className="md:col-span-12 flex justify-between items-center py-6 mt-8 border-t border-outline-variant">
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
            Continue to Decision <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
