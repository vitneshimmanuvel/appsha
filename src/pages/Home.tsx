import React from 'react';
import { MapPin, Bell, ChevronRight, Sparkles, ChefHat, Baby, Car, Zap, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import WorkerCard from '../components/WorkerCard';
import { MOCK_WORKERS } from '../lib/mockData';

const ICONS: Record<string, React.ElementType> = {
  Sparkles, ChefHat, Baby, Car, Zap, Wrench
};

const CATEGORIES = [
  { id: 'maid', name: 'Maid', icon: 'Sparkles', color: 'bg-blue-100 text-blue-600' },
  { id: 'cook', name: 'Cook', icon: 'ChefHat', color: 'bg-green-100 text-green-600' },
  { id: 'babysitter', name: 'Babysitter', icon: 'Baby', color: 'bg-yellow-100 text-yellow-600' },
  { id: 'driver', name: 'Driver', icon: 'Car', color: 'bg-purple-100 text-purple-600' },
  { id: 'electrician', name: 'Electrician', icon: 'Zap', color: 'bg-orange-100 text-orange-600' },
  { id: 'plumber', name: 'Plumber', icon: 'Wrench', color: 'bg-teal-100 text-teal-600' },
];

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-background relative pb-[80px] overflow-y-auto overflow-x-hidden no-scrollbar">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 bg-primary text-primary-foreground rounded-b-3xl sticky top-0 z-20 shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-primary-foreground/80 text-sm mb-1">Good Morning, Priya</p>
            <div className="flex items-center font-semibold text-lg">
              <MapPin className="w-5 h-5 mr-1.5" />
              Adyar, Chennai
            </div>
          </div>
          <button className="p-2 bg-white/10 rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-primary"></span>
          </button>
        </div>

        {/* Subscription Banner */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-sm">Upgrade to Premium</h3>
            <p className="text-xs text-primary-foreground/70 mt-1">Get verified workers instantly.</p>
          </div>
          <button className="bg-accent text-accent-foreground text-xs font-bold px-4 py-2 rounded-lg">
            ₹399/mo
          </button>
        </div>
      </header>

      <main className="px-6 py-6 space-y-8">
        {/* Categories */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-foreground">Find Services</h2>
            <Link to="/search" className="text-sm text-primary font-medium flex items-center">
              See All <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = ICONS[cat.icon];
              return (
                <Link 
                  key={cat.id} 
                  to={`/search?category=${cat.id}`}
                  className="flex flex-col items-center p-3 bg-card border border-border rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${cat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium text-center">{cat.name}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recommended Workers */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-foreground">Recommended For You</h2>
          </div>
          <div className="space-y-4">
            {MOCK_WORKERS.slice(0, 3).map((worker, index) => (
              <WorkerCard key={worker.id} worker={worker} index={index} />
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}