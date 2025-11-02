
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import ResultDisplay from './components/ResultDisplay';
import { analyzeOptionData } from './services/geminiService';
import { type AnalysisResult } from './types';
import { SAMPLE_INPUT } from './constants';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>(JSON.stringify(SAMPLE_INPUT, null, 2));
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isThinkingMode, setIsThinkingMode] = useState<boolean>(false);

  const handleAnalyze = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      // Validate if input is valid JSON
      JSON.parse(inputText);
    } catch (e) {
      setError('Invalid JSON format. Please check your input.');
      setIsLoading(false);
      return;
    }

    try {
      const result = await analyzeOptionData(inputText, isThinkingMode);
      setAnalysisResult(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred during analysis.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [inputText, isThinkingMode]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <InputArea
              inputText={inputText}
              setInputText={setInputText}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              isThinkingMode={isThinkingMode}
              setIsThinkingMode={setIsThinkingMode}
            />
            <ResultDisplay
              result={analysisResult}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
