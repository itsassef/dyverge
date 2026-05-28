/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenId = 'welcome' | 'analysis' | 'bottleneck' | 'options' | 'impact' | 'execute' | 'summary';

export interface AppState {
  currentScreen: ScreenId;
  role: 'COO' | 'OperationsManager' | null;
}
