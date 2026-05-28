/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
"use client";

import { UserCircle } from "lucide-react";
import type { ScreenId } from "./types";

interface HeaderProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export function Header({ currentScreen, onNavigate }: HeaderProps) {
  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'analysis', label: 'Analysis' },
    { id: 'bottleneck', label: 'Bottleneck' },
    { id: 'options', label: 'Options' },
    { id: 'impact', label: 'Impact' },
    { id: 'execute', label: 'Execute' },
  ];

  return (
    <header className="bg-white border-b border-outline-variant sticky top-0 z-50">
      <div className="flex justify-between items-center h-16 px-8 w-full max-w-[1440px] mx-auto">
        <div 
          className="text-xl font-black tracking-tighter uppercase cursor-pointer"
          onClick={() => onNavigate('welcome')}
        >
          Dyverge
        </div>
        <nav className="hidden md:flex gap-8 h-full items-center pt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`font-label-bold uppercase tracking-tight text-sm pb-4 transition-colors relative ${
                currentScreen === item.id 
                  ? 'text-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
              {currentScreen === item.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <UserCircle className="h-6 w-6 cursor-pointer text-primary transition-opacity hover:opacity-80" />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-12 border-t border-outline-variant w-full mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 w-full max-w-[1440px] mx-auto gap-4">
        <div className="font-label-caps text-on-surface-variant uppercase tracking-widest text-[10px]">
          © 2024 Dyverge Operational Intelligence
        </div>
        <div className="flex gap-8">
          <a href="#" className="font-label-caps text-on-surface-variant hover:underline uppercase text-[10px]">Privacy Policy</a>
          <a href="#" className="font-label-caps text-on-surface-variant hover:underline uppercase text-[10px]">Contact Support</a>
        </div>
      </div>
    </footer>
  );
}
