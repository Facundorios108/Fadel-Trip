import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine which section is active based on current path
  const isActive = (path) => {
    if (path === '/timeline') {
      return location.pathname === '/timeline' || location.pathname === '/dashboard' || location.pathname === '/activity-detail';
    }
    return location.pathname === path;
  };

  const navItems = [
    { 
      path: '/timeline', 
      icon: 'timeline', 
      label: 'TIMELINE',
      iconFilled: false
    },
    { 
      path: '/map', 
      icon: 'map', 
      label: 'MAP',
      iconFilled: false
    },
    { 
      path: '/wallet', 
      icon: 'account_balance_wallet', 
      label: 'WALLET',
      iconFilled: false
    },
    { 
      path: '/profile', 
      icon: 'person', 
      label: 'PROFILE',
      iconFilled: false
    }
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-30">
      <div className="flex items-center justify-around bg-[#2C3E50] dark:bg-[#2C3E50] backdrop-blur-md rounded-full h-20 px-4 shadow-2xl">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive(item.path) 
                ? 'text-primary' 
                : 'text-slate-400 hover:text-primary'
            }`}
          >
            <span 
              className="material-symbols-outlined text-2xl"
              style={isActive(item.path) ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
