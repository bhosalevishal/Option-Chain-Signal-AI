
import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4 mb-2">
        <ChartBarIcon className="w-10 h-10 text-cyan-400" />
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Option Signal AI
        </h1>
      </div>
      <p className="text-gray-400 max-w-2xl mx-auto">
        Paste ATM's option chain and greeks data to receive an AI-generated trading signal, confidence score, and rationale.
      </p>
    </header>
  );
};

export default Header;
