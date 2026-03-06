import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Briefcase, User } from 'lucide-react';

const BottomNav = () => {
  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/jobs', icon: Briefcase, label: 'My Jobs' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="absolute bottom-0 w-full bg-background border-t border-border pb-safe pt-2 px-6 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center p-2 space-y-1 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`
            }
          >
            <Icon size={24} strokeWidth={2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default BottomNav;