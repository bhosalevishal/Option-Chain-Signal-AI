
export type Signal = 'Buy CE' | 'Buy PE' | 'Neutral';

export interface AnalysisResult {
  signal: Signal;
  confidence: number;
  reason: string;
  tradingsymbol?: string;
}