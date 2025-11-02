
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { ThinkingIcon } from './icons/ThinkingIcon';

interface InputAreaProps {
  inputText: string;
  setInputText: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  isThinkingMode: boolean;
  setIsThinkingMode: (value: boolean) => void;
}

const InputArea: React.FC<InputAreaProps> = ({
  inputText,
  setInputText,
  onAnalyze,
  isLoading,
  isThinkingMode,
  setIsThinkingMode,
}) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col h-full">
      <label htmlFor="option-data" className="text-lg font-semibold mb-2 text-gray-300">
        Option Chain JSON Data
      </label>
      <textarea
        id="option-data"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Paste your JSON data here..."
        className="flex-grow w-full p-3 bg-gray-900 border-2 border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors text-sm font-mono"
        style={{ minHeight: '300px' }}
      />
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={() => setIsThinkingMode(!isThinkingMode)}
          className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all duration-300 w-full sm:w-auto ${
            isThinkingMode
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
          }`}
          title="Toggle for deeper, more complex analysis (slower)"
        >
          <ThinkingIcon className="w-5 h-5" />
          <span>Thinking Mode</span>
           <div className={`w-4 h-4 rounded-full border-2 ${isThinkingMode ? 'bg-purple-300 border-white' : 'border-gray-400'}`}></div>
        </button>

        <button
          onClick={onAnalyze}
          disabled={isLoading}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
             <>
              <SparklesIcon className="w-5 h-5" />
              Analyze Data
             </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputArea;
