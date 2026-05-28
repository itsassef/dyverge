/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, ClipboardCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ExecuteProps {
  onExecute: () => void;
  onBack: () => void;
}

export function ExecuteScreen({ onExecute, onBack }: ExecuteProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1280px] mx-auto px-margin-page py-stack-lg flex-grow flex flex-col items-center justify-center text-center"
    >
      <div className="max-w-xl">
        <h1 className="font-display-xl text-primary mb-stack-md">Ready to deploy.</h1>
        <p className="font-body-lg text-on-surface-variant mb-stack-lg">
          The following operational changes will be pushed to the scheduling system and stakeholder dashboards once you confirm.
        </p>

        <div className="bg-white border border-outline-variant p-gutter text-left mb-stack-lg">
          <h3 className="font-label-bold text-outline uppercase mb-stack-md">Execution Checklist</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 bg-primary rounded-full" />
              </div>
              <span className="font-body-md text-on-surface">Reassign Alex Rivera to Reporting Division (Review Phase)</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center mt-0.5">
                <div className="w-2 h-2 bg-primary rounded-full" />
              </div>
              <span className="font-body-md text-on-surface">Update Senior Analyst daily throughput targets (+50%)</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-outline-variant mt-2 mx-1.5" />
              <span className="font-body-md text-on-surface-variant italic">Stakeholder notification: "Diagnostic workflow optimization"</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={onExecute}
            className="w-full bg-primary text-on-primary py-6 px-12 font-label-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all active:scale-[0.98] shadow-xl"
          >
            <Play className="fill-current w-5 h-5" /> Execute Intervention
          </button>
          
          <button 
            onClick={onBack}
            className="w-full border border-outline-variant text-on-surface-variant py-4 px-12 font-label-bold uppercase tracking-widest hover:bg-surface-container-low transition-all"
          >
            Review Simulation
          </button>
        </div>
      </div>

      <div className="mt-24 opacity-10">
        <ClipboardCheck className="w-32 h-32 text-primary" />
      </div>
    </motion.div>
  );
}
