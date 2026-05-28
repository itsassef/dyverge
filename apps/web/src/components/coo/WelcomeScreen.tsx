/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Building2, UserCog, BarChart as Analytics } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomeProps {
  onEnter: (role: 'COO' | 'OperationsManager') => void;
}

export function WelcomeScreen({ onEnter }: WelcomeProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex-grow flex flex-col items-center justify-center px-margin-page py-stack-lg max-w-[1280px] mx-auto w-full"
    >
      <div className="text-center mb-stack-lg space-y-stack-sm max-w-2xl">
        <h1 className="font-display-xl text-primary mb-stack-sm">
          Welcome to Dyverge.
        </h1>
        <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto">
          See what is slowing operations, decide what to fix, and track results.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg w-full max-w-4xl mt-stack-lg">
        {/* Active Selection: COO */}
        <div className="bg-white border-2 border-primary p-gutter shadow-sm relative overflow-hidden flex flex-col group transition-all">
          <div className="mb-stack-md flex justify-between items-start">
            <Building2 className="w-10 h-10 text-primary" />
            <span className="bg-primary text-white font-label-caps px-2 py-1 rounded-sm uppercase">Active Selection</span>
          </div>
          <h3 className="font-headline-md text-primary mb-stack-sm">Chief Operating Officer</h3>
          <p className="font-body-md text-on-surface-variant mb-stack-lg">
            Full access to operational intelligence, bottleneck mapping, and high-impact decision modeling tools.
          </p>
          <div className="mt-auto">
            <button 
              onClick={() => onEnter('COO')}
              className="w-full bg-primary text-on-primary font-label-bold py-stack-md uppercase tracking-widest hover:bg-zinc-800 transition-all active:scale-[0.98]"
            >
              Enter Workspace
            </button>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-[0.03] pointer-events-none">
            <Analytics className="w-48 h-48" />
          </div>
        </div>

        {/* Inactive Selection: Operations Manager */}
        <div className="bg-white border border-outline-variant p-gutter hover:border-outline transition-all flex flex-col opacity-70 hover:opacity-100 group">
          <div className="mb-stack-md">
            <UserCog className="w-10 h-10 text-on-surface-variant group-hover:text-primary transition-colors" />
          </div>
          <h3 className="font-headline-md text-primary mb-stack-sm">Operational Manager</h3>
          <p className="font-body-md text-on-surface-variant mb-stack-lg">
            Focus on tactical execution, real-time tracking, and team-level performance metrics.
          </p>
          <div className="mt-auto">
            <button 
              onClick={() => onEnter('OperationsManager')}
              className="w-full border border-primary text-primary font-label-bold py-stack-md uppercase tracking-widest hover:bg-surface-container-low transition-all active:scale-[0.98]"
            >
              Request Access
            </button>
          </div>
        </div>
      </div>

      <div className="mt-stack-lg w-full max-w-4xl h-64 overflow-hidden border border-outline-variant">
        <img 
          alt="Operational Intelligence Center" 
          className="w-full h-full object-cover grayscale contrast-125" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeDrlVq0_Kg6TTaXDHQxzUKvI7OVytv2ncKt7H--VIDgMda3nL5py61OC-vhtf7VGA1n8Psn4w-h9wyeELsUzwOaVvTD5aH_RT3xjn1vX2bXDR17L41Vqvv48CNmgcCKhqSHHoESQBF2qoYMfqtCmyJ5i2HsHZ7DyxXj9jARHgS-0wDkCG4cRk6dywAScYtvXoPtw7JSNYtZd6JFi_Hklnx5sDYlbfTh7Wptz065-YFMqyncAuf6HvN4zPeowwOjDv6jEMjmYo__zg"
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
}
