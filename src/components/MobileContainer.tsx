import React from 'react';

const MobileContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[400px] h-[850px] max-h-[100dvh] bg-background relative shadow-2xl sm:rounded-[2.5rem] sm:border-[8px] border-gray-900 overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default MobileContainer;