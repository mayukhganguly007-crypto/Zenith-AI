
export interface DiagnosticEntry {
  id: string;
  timestamp: number;
  problem: string;
  rootCause: string;
  positivityScore: number;
  stressLevel: number;
  solutions: Solution[];
  groundingSources: GroundingSource[];
}

export interface Solution {
  title: string;
  description: string;
  actionStep: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface UserStats {
  averagePositivity: number;
  challengesResolved: number;
  topStressors: string[];
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  DIAGNOSTIC = 'DIAGNOSTIC',
  HISTORY = 'HISTORY',
  INSIGHTS = 'INSIGHTS'
}
