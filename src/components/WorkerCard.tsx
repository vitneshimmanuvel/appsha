import React from 'react';
import { Star, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface WorkerCardProps {
  worker: {
    id: string;
    name: string;
    role: string;
    rating: number;
    reviews: number;
    experience: string;
    distance: string;
    salary: string;
    verified: boolean;
    image: string;
  };
  index?: number;
}

const WorkerCard = ({ worker, index = 0 }: WorkerCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex gap-4">
        <div className="relative">
          <img 
            src={worker.image} 
            alt={worker.name} 
            className="w-20 h-20 rounded-xl object-cover"
          />
          {worker.verified && (
            <div className="absolute -bottom-2 -right-2 bg-background rounded-full p-0.5">
              <ShieldCheck className="w-5 h-5 text-secondary fill-secondary/20" />
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-foreground text-lg leading-tight">{worker.name}</h3>
              <p className="text-sm text-muted-foreground">{worker.role}</p>
            </div>
            <div className="flex items-center bg-accent/20 text-accent-foreground px-2 py-1 rounded-md text-xs font-semibold">
              <Star className="w-3 h-3 mr-1 fill-accent text-accent" />
              {worker.rating}
            </div>
          </div>
          
          <div className="mt-3 flex items-center text-xs text-muted-foreground gap-3">
            <span className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {worker.distance}
            </span>
            <span>•</span>
            <span>{worker.experience} exp.</span>
          </div>
          
          <div className="mt-3 flex justify-between items-center">
            <span className="font-semibold text-primary">{worker.salary}</span>
            <Link 
              to={`/worker/${worker.id}`}
              className="text-xs font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-colors"
            >
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WorkerCard;