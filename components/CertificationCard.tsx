import React from 'react';
import { ExternalLink, Award, Building2, BarChart, DollarSign } from 'lucide-react';
import { Certification } from '../types';

interface CertificationCardProps {
  cert: Certification;
}

export const CertificationCard: React.FC<CertificationCardProps> = ({ cert }) => {
  const getDifficultyColor = (diff?: string) => {
    const lower = diff?.toLowerCase() || '';
    if (lower.includes('beginner')) return 'text-green-400 bg-green-400/10 border-green-400/20';
    if (lower.includes('intermediate')) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    if (lower.includes('advanced')) return 'text-red-400 bg-red-400/10 border-red-400/20';
    return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  };

  const getCostColor = (cost?: string) => {
    const lower = cost?.toLowerCase() || '';
    if (lower === 'free') return 'text-cyber bg-cyber/10 border-cyber/20';
    return 'text-blue-300 bg-blue-400/10 border-blue-400/20';
  };

  return (
    <div className="group relative bg-cyber-card border border-cyber-border hover:border-cyber/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-cyber/5 flex flex-col h-full overflow-hidden">
      
      {/* Background glow effect on hover */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-cyber/5 rounded-full blur-2xl group-hover:bg-cyber/10 transition-all duration-500"></div>

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex gap-3">
            <div className="p-2.5 bg-cyber-bg rounded-lg border border-cyber-border group-hover:border-cyber/30 transition-colors">
            <Award className="w-6 h-6 text-cyber" />
            </div>
        </div>
        
        {cert.url && (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors p-1"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        )}
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-cyber transition-colors relative z-10">
        {cert.title}
      </h3>
      
      <div className="flex flex-wrap gap-2 mb-4 relative z-10">
        <span className={`text-xs font-mono px-2 py-1 rounded border flex items-center gap-1 ${getDifficultyColor(cert.difficulty)}`}>
            <BarChart className="w-3 h-3" />
            {cert.difficulty || 'All Levels'}
        </span>
        <span className={`text-xs font-mono px-2 py-1 rounded border flex items-center gap-1 ${getCostColor(cert.costType)}`}>
            <DollarSign className="w-3 h-3" />
            {cert.costType || 'Free'}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-4 text-gray-400 text-sm relative z-10">
        <Building2 className="w-4 h-4" />
        <span className="font-mono text-xs uppercase tracking-wider">{cert.provider}</span>
      </div>
      
      <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow relative z-10">
        {cert.description}
      </p>
      
      <div className="mt-auto relative z-10">
        {cert.url ? (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-2.5 px-4 rounded-lg bg-cyber-bg border border-cyber-border text-gray-300 font-medium hover:bg-cyber hover:text-black hover:border-cyber transition-all duration-300 shadow-[0_0_10px_rgba(0,0,0,0.2)] group-hover:shadow-[0_0_15px_rgba(0,255,157,0.1)]"
          >
            Start Learning
          </a>
        ) : (
          <button disabled className="block w-full text-center py-2.5 px-4 rounded-lg bg-cyber-bg/30 border border-cyber-border/30 text-gray-600 cursor-not-allowed font-medium">
            Link Not Available
          </button>
        )}
      </div>
    </div>
  );
};