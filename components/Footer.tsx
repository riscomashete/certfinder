import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-cyber-border py-8 bg-cyber-bg">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          Powered by <span className="text-cyber">Gemini 2.5</span>. Results gathered from real-time web search.
        </p>
        <p className="text-gray-600 text-xs mt-2">
          Always verify certification details on the official provider's website.
        </p>
      </div>
    </footer>
  );
};