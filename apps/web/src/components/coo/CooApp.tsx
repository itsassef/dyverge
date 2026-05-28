/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
"use client";

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Header, Footer } from './Header';
import { WelcomeScreen } from './WelcomeScreen';
import { AnalysisScreen } from './AnalysisScreen';
import { BottleneckScreen } from './BottleneckScreen';
import { OptionsScreen } from './OptionsScreen';
import { ImpactScreen } from './ImpactScreen';
import { ExecuteScreen } from './ExecuteScreen';
import { SummaryScreen } from './SummaryScreen';
import type { ScreenId, AppState } from './types';

export default function CooApp() {
  const [state, setState] = useState<AppState>({
    currentScreen: 'welcome',
    role: null,
  });

  const navigateTo = (screen: ScreenId) => {
    setState((prev) => ({ ...prev, currentScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnter = (role: 'COO' | 'OperationsManager') => {
    setState({ currentScreen: 'analysis', role });
  };

  const handleNext = () => {
    const screens: ScreenId[] = ['welcome', 'analysis', 'bottleneck', 'options', 'impact', 'execute', 'summary'];
    const currentIndex = screens.indexOf(state.currentScreen);
    if (currentIndex < screens.length - 1) {
      navigateTo(screens[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const screens: ScreenId[] = ['welcome', 'analysis', 'bottleneck', 'options', 'impact', 'execute', 'summary'];
    const currentIndex = screens.indexOf(state.currentScreen);
    if (currentIndex > 0) {
      navigateTo(screens[currentIndex - 1]);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans select-none selection:bg-primary selection:text-on-primary">
      {state.currentScreen !== 'welcome' && (
        <Header currentScreen={state.currentScreen} onNavigate={navigateTo} />
      )}

      <main className="flex-grow flex flex-col pt-4 pb-20">
        <AnimatePresence mode="wait">
          {state.currentScreen === 'welcome' && (
            <WelcomeScreen key="welcome" onEnter={handleEnter} />
          )}
          {state.currentScreen === 'analysis' && (
            <AnalysisScreen key="analysis" onNext={handleNext} onBack={handleBack} />
          )}
          {state.currentScreen === 'bottleneck' && (
            <BottleneckScreen key="bottleneck" onNext={handleNext} onBack={handleBack} />
          )}
          {state.currentScreen === 'options' && (
            <OptionsScreen key="options" onNext={handleNext} onBack={handleBack} />
          )}
          {state.currentScreen === 'impact' && (
            <ImpactScreen key="impact" onNext={handleNext} onBack={handleBack} />
          )}
          {state.currentScreen === 'execute' && (
            <ExecuteScreen key="execute" onExecute={handleNext} onBack={handleBack} />
          )}
          {state.currentScreen === 'summary' && (
            <SummaryScreen key="summary" onRestart={() => navigateTo('welcome')} />
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
