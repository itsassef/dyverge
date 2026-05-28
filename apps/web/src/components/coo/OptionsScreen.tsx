/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, FileSpreadsheet, Bot, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface OptionsProps {
  onNext: () => void;
  onBack: () => void;
}

export function OptionsScreen({ onNext, onBack }: OptionsProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(0);

  const options = [
    {
      id: 0,
      icon: Users,
      title: 'Move one person to review.',
      description: 'Reassigning a senior technician from the preparation team to the review phase full-time.',
      impact: 'Immediate capacity boost.',
      risk: 'May create minor prep backup.',
      cost: 'Zero USD'
    },
    {
      id: 1,
      icon: FileSpreadsheet,
      title: 'Use standardized report templates.',
      description: 'Implementing a uniform data entry system to reduce clarification requests and manual cleaning.',
      impact: 'Consistency improvement.',
      risk: 'One-week implementation lag.',
      cost: '$4,500 One-time'
    },
    {
      id: 2,
      icon: Bot,
      title: 'Auto-send reports when clear.',
      description: 'Deploying an automated rule-set that dispatches non-critical reports based on laboratory metrics.',
      impact: 'Significant time savings.',
      risk: 'Requires strict validation rules.',
      cost: '$200 / Month'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1280px] mx-auto px-margin-page py-stack-lg flex-grow flex flex-col"
    >
      <div className="mb-stack-lg">
        <h1 className="font-display-xl text-primary mb-unit">What can we do.</h1>
        <p className="font-body-lg text-on-surface-variant max-w-2xl">Dyverge recommends these interventions based on team availability and cost constraints.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter flex-grow">
        {options.map((option) => (
          <div 
            key={option.id}
            onClick={() => setSelectedOption(option.id)}
            className={`cursor-pointer transition-all border p-stack-lg flex flex-col group ${
              selectedOption === option.id 
                ? 'bg-primary text-on-primary border-primary ring-4 ring-primary/20' 
                : 'bg-white text-on-surface border-outline-variant hover:border-primary'
            }`}
          >
            <div className="mb-stack-md flex justify-between items-start">
              <option.icon className={`w-8 h-8 ${selectedOption === option.id ? 'text-on-primary' : 'text-primary'}`} />
              {selectedOption === option.id && (
                <div className="bg-white rounded-full p-1">
                  <Check className="w-4 h-4 text-primary" />
                </div>
              )}
            </div>
            
            <h3 className={`font-headline-sm mb-stack-sm ${selectedOption === option.id ? 'text-white' : 'text-primary'}`}>
              {option.title}
            </h3>
            
            <p className={`font-body-md mb-stack-lg ${selectedOption === option.id ? 'text-white/80' : 'text-on-surface-variant'}`}>
              {option.description}
            </p>

            <div className={`mt-auto space-y-3 pt-6 border-t ${selectedOption === option.id ? 'border-white/10' : 'border-outline-variant'}`}>
              <div className="flex justify-between items-center">
                <span className="font-label-caps uppercase text-[10px] opacity-70">Projected Impact</span>
                <span className="font-label-bold text-xs">{option.impact}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-label-caps uppercase text-[10px] opacity-70">Risk Profile</span>
                <span className="font-label-bold text-xs">{option.risk}</span>
              </div>
              <div className="flex justify-between items-center bg-black/5 p-2 -mx-2">
                <span className="font-label-caps uppercase text-[10px] opacity-70">Resource Cost</span>
                <span className="font-label-bold text-xs">{option.cost}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center py-6 mt-12 border-t border-outline-variant">
        <button 
          onClick={onBack}
          className="border border-primary text-primary px-8 py-4 font-label-bold uppercase tracking-widest flex items-center gap-2 hover:bg-surface-container-low transition-all active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <button 
          onClick={onNext}
          disabled={selectedOption === null}
          className="bg-primary text-on-primary px-8 py-4 font-label-bold uppercase tracking-widest flex items-center gap-2 hover:bg-zinc-800 transition-all active:scale-95 disabled:opacity-50"
        >
          Simulation View <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
