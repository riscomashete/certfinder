import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CertificationCard } from './components/CertificationCard';
import { Footer } from './components/Footer';
import { searchCertifications } from './services/geminiService';
import { SearchState, SearchResult } from './types';
import { AlertCircle, BookOpen, SearchX } from 'lucide-react';

const App: React.FC = () => {
  const [searchState, setSearchState] = useState<SearchState>({
    status: 'idle',
    query: '',
    data: null,
  });
  
  // Use a ref for the results section to scroll to it
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (query: string) => {
    setSearchState((prev) => ({ ...prev, status: 'loading', query }));
    try {
      const result: SearchResult = await searchCertifications(query);
      setSearchState({
        status: 'success',
        query,
        data: result,
      });
      // Small delay to ensure render happens before scroll
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error: any) {
      setSearchState({
        status: 'error',
        query,
        data: null,
        error: error.message || 'An error occurred during search.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-cyber-bg flex flex-col font-sans selection:bg-cyber/30 selection:text-cyber">
      <Header />
      
      <main className="flex-grow flex flex-col">
        {/* Hero Section */}
        <div className="relative py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyber/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <svg width="200" height="200" viewBox="0 0 200 200" className="text-cyber fill-current">
                <path d="M0 0h20v20H0V0zm40 0h20v20H40V0zm40 0h20v20H80V0zm40 0h20v20h-20V0zm40 0h20v20h-20V0zM0 40h20v20H0V40zm40 40h20v20H40V80zm40 40h20v20H80v-20zm40 40h20v20h-20v-20z" />
              </svg>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 tracking-tight">
              Master Cybersecurity <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber to-blue-500">
                For Free
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
              Discover top-rated free certifications and courses from around the web. 
              Powered by AI to help you start your security career without the cost.
            </p>
            
            <SearchBar onSearch={handleSearch} isLoading={searchState.status === 'loading'} />
        </div>

        {/* Results Section */}
        <div ref={resultsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
          
          {searchState.status === 'loading' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-cyber-card border border-cyber-border rounded-xl p-6 h-64 flex flex-col">
                  <div className="h-8 w-8 bg-cyber-border rounded mb-4"></div>
                  <div className="h-6 bg-cyber-border rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-cyber-border rounded w-1/4 mb-6"></div>
                  <div className="h-4 bg-cyber-border rounded w-full mb-2"></div>
                  <div className="h-4 bg-cyber-border rounded w-full mb-2"></div>
                </div>
              ))}
            </div>
          )}

          {searchState.status === 'error' && (
             <div className="flex flex-col items-center justify-center p-12 bg-red-900/10 border border-red-900/30 rounded-2xl">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Search Failed</h3>
                <p className="text-gray-400">{searchState.error}</p>
             </div>
          )}

          {searchState.status === 'success' && searchState.data && (
            <div className="space-y-12">
              
              {/* Header for Results */}
              <div className="flex items-center justify-between border-b border-cyber-border pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-cyber" />
                  Search Results
                </h2>
                <span className="text-sm text-gray-500 font-mono bg-cyber-card px-3 py-1 rounded-full border border-cyber-border">
                  Found {searchState.data.certifications.length} courses
                </span>
              </div>

              {/* No Certifications Found Fallback */}
              {searchState.data.certifications.length === 0 && (
                <div className="text-center py-12 bg-cyber-card/50 rounded-2xl border border-dashed border-cyber-border">
                  <SearchX className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">
                    We couldn't extract specific formatted courses for this query. 
                    <br />
                    Please check the summary below or try a broader search like "network security".
                  </p>
                </div>
              )}

              {/* Grid of Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchState.data.certifications.map((cert) => (
                  <CertificationCard key={cert.id} cert={cert} />
                ))}
              </div>

              {/* Additional AI Commentary / Raw Text fallback */}
              {searchState.data.rawText && (
                <div className="bg-cyber-card border border-cyber-border rounded-xl p-8">
                   <h3 className="text-lg font-bold text-white mb-4">AI Insight</h3>
                   <div className="prose prose-invert max-w-none text-gray-400 whitespace-pre-line">
                     {searchState.data.rawText}
                   </div>
                </div>
              )}

              {/* Sources */}
              {searchState.data.sources.length > 0 && (
                <div className="mt-8 pt-8 border-t border-cyber-border">
                   <h3 className="text-sm font-mono text-gray-500 mb-4 uppercase tracking-wider">Sources & References</h3>
                   <div className="flex flex-wrap gap-3">
                      {searchState.data.sources.map((source, idx) => (
                        <a 
                          key={idx}
                          href={source.uri}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs bg-cyber-dark/20 text-cyber-dark hover:text-cyber hover:bg-cyber-dark/30 px-3 py-1.5 rounded transition-colors truncate max-w-[200px]"
                        >
                          {source.title}
                        </a>
                      ))}
                   </div>
                </div>
              )}

            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;