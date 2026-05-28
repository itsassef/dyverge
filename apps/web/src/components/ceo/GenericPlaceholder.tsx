'use client';

import { motion } from 'motion/react';
import { Target, AlertTriangle } from 'lucide-react';

export default function GenericPlaceholder({ title, description }: { title: string, description: string }) {
  return (
    <div className="max-w-container-max mx-auto px-gutter py-margin-page min-h-screen">
      <section className="mb-stack-lg max-w-2xl">
        <div className="flex items-center gap-2 mb-4">
          <Target className="text-primary" size={20} />
          <span className="font-label-caps text-outline tracking-wider text-[10px]">Module: {title}</span>
        </div>
        <h1 className="text-display text-on-surface mb-stack-sm font-display">{title}.</h1>
        <p className="text-body-lg text-secondary leading-relaxed">
          {description}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        <div className="bg-surface-container-lowest border border-outline-variant p-gutter rounded-lg min-h-[300px] flex flex-col justify-center items-center text-center">
          <div className="mb-4 text-outline opacity-20">
            <Target size={64} strokeWidth={1} />
          </div>
          <p className="text-secondary font-label-caps tracking-widest text-[10px]">Analytical Framework Development</p>
          <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium">
            <span>In Preview Mode</span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
          </div>
        </div>
        <div className="bg-white border border-outline-variant p-gutter rounded-lg min-h-[300px] flex flex-col justify-center gap-6">
          <div className="flex gap-4">
            <div className="bg-error-container p-2 rounded">
              <AlertTriangle size={18} className="text-on-error-container" />
            </div>
            <div>
              <p className="font-bold text-on-surface">Data Stream Connectivity</p>
              <p className="text-sm text-secondary">Checking for active laboratory laboratory feedback loops...</p>
            </div>
          </div>
          <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "65%" }}
              className="h-full bg-primary"
            />
          </div>
          <p className="text-[10px] text-outline font-label-caps uppercase tracking-widest text-right">System Sync: 65%</p>
        </div>
      </div>
    </div>
  );
}
