/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertCircle, UserX, RotateCcw, TimerOff, Info, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface BottleneckProps {
  onNext: () => void;
  onBack: () => void;
}

export function BottleneckScreen({ onNext, onBack }: BottleneckProps) {
  const bottlenecks = [
    {
      icon: AlertCircle,
      title: 'Review queue is too high.',
      description: 'Current backlog exceeds 48 hours of total processing time, creating a persistent lag in downstream delivery.'
    },
    {
      icon: UserX,
      title: 'One reviewer is overloaded.',
      description: 'Senior analyst allocation is skewed, with 85% of critical reports assigned to a single stakeholder.'
    },
    {
      icon: RotateCcw,
      title: 'Some reports need repeated clarification.',
      description: 'Non-standardized data inputs from the laboratory phase require manual interventions and follow-up emails.'
    },
    {
      icon: TimerOff,
      title: 'Handoff between lab and reporting is slow.',
      description: 'The transition from raw data acquisition to report generation lacks automated triggers, resulting in idle time.'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1280px] mx-auto px-margin-page py-stack-lg flex-grow flex flex-col"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Column: Primary Analysis */}
        <div className="lg:col-span-7 flex flex-col gap-stack-lg">
          <section>
            <span className="font-label-bold text-on-secondary-container uppercase mb-unit block">Root Cause Discovery</span>
            <h1 className="font-display-xl text-primary mb-stack-md">Why this is happening.</h1>
            <div className="p-8 bg-white border border-outline-variant">
              <p className="font-body-lg text-on-surface-variant mb-8">
                Our diagnostic engine has identified systemic inefficiencies within the post-testing phase. The delay is not in testing. It is mainly in review and handoff.
              </p>
              
              <div className="space-y-gutter">
                {bottlenecks.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-stack-md group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-surface-container flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-title-sm text-primary mb-1">{item.title}</h3>
                      <p className="font-body-md text-on-surface-variant">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Visual Evidence & Insights */}
        <div className="lg:col-span-5 flex flex-col gap-stack-lg">
          <div className="bg-primary-container p-stack-lg text-white flex flex-col gap-4">
            <span className="font-label-bold text-on-primary-container uppercase">Operational Insight</span>
            <p className="font-headline-md leading-snug">
              Identifying the friction point allows for targeted intervention rather than broad departmental restructuring.
            </p>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-3">
              <Info className="w-5 h-5 fill-white/10" />
              <span className="font-body-md">Resource optimization required in Reporting Division.</span>
            </div>
          </div>

          <div className="bg-white border border-outline-variant overflow-hidden">
            <div className="aspect-video relative overflow-hidden">
              <img 
                className="w-full h-full object-cover grayscale brightness-90" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1eEGvfdVSEMl7CnGNIQKT5vs1ZXaH5ctUF-MTe3A3g5epgvmnQAINqbcI_rn3-4dFxiX3TRbYLx7gWQBaDPo_LmpTvhsQIVD1O3t4qMq0slawIGiVqaD-y3ZchCVkxHGDAHYTDQICbD2qRCCGWkZGyqCpZ96rcMWeKnwwnv-qiksOyZKTRCew-rFLRmd9LKUWVGZEfyLMqHIRyEiF7MrtNmci2yCATAi765iMMmQZqh66J4QYxexFA1Iw8O-Xk6GHfEjqKHXUxmYj"
                alt="Analytical visualizer"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div className="p-stack-md">
              <h4 className="font-label-bold text-primary uppercase mb-2">Live Throughput Data</h4>
              <p className="font-body-md text-on-surface-variant">Visualizing the flow from Lab to Review to Final Report. Red zones indicate severe friction at Handoff.</p>
            </div>
          </div>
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
            What can we do? <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
