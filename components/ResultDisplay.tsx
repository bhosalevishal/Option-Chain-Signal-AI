
import React from 'react';
import { type AnalysisResult, type Signal } from '../types';
import { LightBulbIcon } from './icons/LightBulbIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { TagIcon } from './icons/TagIcon';

interface ResultDisplayProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}

const getSignalColorClasses = (signal: Signal): string => {
  switch (signal) {
    case 'Buy CE':
      return 'bg-green-500/10 text-green-400 border-green-500/30';
    case 'Buy PE':
      return 'bg-red-500/10 text-red-400 border-red-500/30';
    case 'Neutral':
      return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
    default:
      return 'bg-gray-700 text-gray-300';
  }
};


const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-4">
        <div className="h-16 bg-gray-700 rounded-lg"></div>
        <div className="h-24 bg-gray-700 rounded-lg"></div>
        <div className="h-20 bg-gray-700 rounded-lg"></div>
    </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSkeleton />;
    }
    
    if (error) {
      return (
        <div className="bg-red-500/10 text-red-400 p-4 rounded-lg border border-red-500/30">
          <h3 className="font-bold">Error</h3>
          <p>{error}</p>
        </div>
      );
    }
    
    if (result) {
      const confidencePercentage = (result.confidence * 100).toFixed(1);
      return (
        <div className="space-y-4">
            <div className={`p-4 rounded-lg border ${getSignalColorClasses(result.signal)}`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <LightBulbIcon className="w-6 h-6"/>
                        <h3 className="text-lg font-semibold">Signal</h3>
                    </div>
                    {result.tradingsymbol && (
                        <div className="flex items-center gap-2 bg-gray-700/50 px-3 py-1 rounded-full text-xs font-mono text-gray-300">
                            <TagIcon className="w-4 h-4" />
                            <span>{result.tradingsymbol}</span>
                        </div>
                    )}
                </div>
                <p className="text-2xl font-bold mt-1">{result.signal}</p>
            </div>

            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <div className="flex items-center gap-3 text-gray-300">
                    <ShieldCheckIcon className="w-6 h-6"/>
                    <h3 className="text-lg font-semibold">Confidence</h3>
                </div>
                <div className="flex items-center gap-4 mt-2">
                     <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2.5 rounded-full" style={{ width: `${confidencePercentage}%` }}></div>
                    </div>
                    <span className="text-xl font-bold text-cyan-400">{confidencePercentage}%</span>
                </div>
            </div>

            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <div className="flex items-center gap-3 text-gray-300">
                    <DocumentTextIcon className="w-6 h-6"/>
                    <h3 className="text-lg font-semibold">Reason</h3>
                </div>
                <p className="mt-2 text-gray-300 italic">"{result.reason}"</p>
            </div>
        </div>
      );
    }

    return (
        <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <p>Analysis results will appear here.</p>
        </div>
    );
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg h-full min-h-[450px]">
      {renderContent()}
    </div>
  );
};

export default ResultDisplay;