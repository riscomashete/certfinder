import React, { useState } from 'react';
import { Search, Loader2, Sparkles } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
    }
  };

  const suggestions = [
    { label: 'Network Security', desc: 'CCNA, Network+' },
    { label: 'Ethical Hacking', desc: 'PenTesting, CEH' },
    { label: 'Cloud Security', desc: 'AWS, Azure' },
    { label: 'SOC Analyst', desc: 'Blue Team Ops' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto relative px-4">
      <form onSubmit={handleSubmit} className="relative group mb-8">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyber-dark via-blue-600 to-cyber rounded-2xl opacity-40 group-hover:opacity-80 transition duration-500 blur-md"></div>
        <div className="relative flex items-center bg-cyber-card rounded-xl border border-cyber-border overflow-hidden shadow-2xl">
          <Search className="w-6 h-6 text-gray-400 ml-6" />
          <input
            type="text"
            className="w-full bg-transparent border-none py-5 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-0 text-lg sm:text-xl font-medium"
            placeholder="What do you want to learn today?"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !value.trim()}
            className="mr-3 px-8 py-3 bg-cyber text-black hover:bg-cyber-dark font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'SEARCH'}
          </button>
        </div>
      </form>
      
      {!isLoading && (
        <div className="animate-fade-in-up">
            <p className="text-center text-gray-500 text-sm mb-4 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-cyber" /> Popular Tracks
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {suggestions.map((item) => (
                <button
                    key={item.label}
                    onClick={() => {
                        setValue(item.label);
                        onSearch(item.label);
                    }}
                    className="flex flex-col items-center justify-center p-4 rounded-xl bg-cyber-card/50 border border-cyber-border hover:border-cyber/50 hover:bg-cyber-card transition-all group"
                >
                    <span className="text-gray-300 font-medium group-hover:text-cyber transition-colors">{item.label}</span>
                    <span className="text-xs text-gray-600 mt-1">{item.desc}</span>
                </button>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};