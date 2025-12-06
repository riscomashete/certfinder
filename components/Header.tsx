import React from 'react';
import { Shield, Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-cyber-border bg-cyber-bg/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-cyber-dark/20 rounded-lg border border-cyber-dark/50">
            <Shield className="w-6 h-6 text-cyber" />
          </div>
          <span className="text-xl font-bold font-mono tracking-tight text-white">
            Cyber<span className="text-cyber">Cert</span>_Finder
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            className="text-gray-400 hover:text-cyber transition-colors text-sm font-mono flex items-center gap-2"
          >
            <Terminal className="w-4 h-4" />
            <span>v1.0.0</span>
          </a>
        </div>
      </div>
    </header>
  );
};