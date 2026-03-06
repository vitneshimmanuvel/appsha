import React, { useState } from 'react';
import { Search as SearchIcon, Map, SlidersHorizontal } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import WorkerCard from '../components/WorkerCard';
import { MOCK_WORKERS } from '../lib/mockData';

export default function Search() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Maids', 'Cooks', 'Drivers', 'Top Rated'];

  return (
    <div className="flex flex-col h-full bg-background relative pb-[80px] overflow-hidden">
      {/* Header & Search Bar */}
      <header className="px-6 pt-8 pb-4 bg-background border-b border-border z-20">
        <h1 className="text-2xl font-bold text-foreground mb-4">Find Workers</h1>
        
        <div className="flex gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by role or name..." 
              className="w-full pl-10 pr-4 py-3 bg-muted border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-shadow"
            />
          </div>
          <button className="p-3 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shadow-sm">
            <Map className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6">
          <button className="flex-shrink-0 p-2 border border-border rounded-lg flex items-center justify-center bg-card">
            <SlidersHorizontal className="w-4 h-4 text-foreground" />
          </button>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === filter 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-card border border-border text-muted-foreground hover:bg-muted'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </header>

      {/* Results List */}
      <main className="flex-1 overflow-y-auto px-6 py-6 space-y-4 no-scrollbar">
        <p className="text-sm font-medium text-muted-foreground mb-2">Showing {MOCK_WORKERS.length} results nearby</p>
        {MOCK_WORKERS.map((worker, index) => (
          <WorkerCard key={worker.id} worker={worker} index={index} />
        ))}
      </main>

      <BottomNav />
    </div>
  );
}