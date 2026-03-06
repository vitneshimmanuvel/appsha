import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, User, Briefcase, Settings, Users } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-20%] w-[300px] h-[300px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-20%] w-[400px] h-[400px] rounded-full bg-white/10 blur-3xl" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-2xl"
        >
          <ShieldCheck className="w-12 h-12 text-primary" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-4xl font-bold mb-2 text-center"
        >
          Choicesick
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-primary-foreground/80 text-lg mb-12 text-center"
        >
          Smart choices for your home.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="w-full space-y-4"
        >
          <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20">
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4 text-center">Select Module to Demo</h2>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => navigate('/home')}
                className="flex flex-col items-center justify-center p-4 bg-white text-primary rounded-2xl hover:bg-gray-50 transition-colors"
              >
                <User className="mb-2" size={24} />
                <span className="text-sm font-semibold">Customer App</span>
              </button>
              
              <button 
                onClick={() => navigate('/worker-app')}
                className="flex flex-col items-center justify-center p-4 bg-white/20 hover:bg-white/30 rounded-2xl transition-colors border border-white/10"
              >
                <Briefcase className="mb-2" size={24} />
                <span className="text-sm font-medium">Worker App</span>
              </button>
              
              <button 
                onClick={() => navigate('/agent-app')}
                className="flex flex-col items-center justify-center p-4 bg-white/20 hover:bg-white/30 rounded-2xl transition-colors border border-white/10"
              >
                <Users className="mb-2" size={24} />
                <span className="text-sm font-medium">Agent App</span>
              </button>

              <button 
                onClick={() => navigate('/admin-dashboard')}
                className="flex flex-col items-center justify-center p-4 bg-white/20 hover:bg-white/30 rounded-2xl transition-colors border border-white/10"
              >
                <Settings className="mb-2" size={24} />
                <span className="text-sm font-medium">Admin</span>
              </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}