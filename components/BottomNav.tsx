import React from 'react';
import { Home, PlusCircle, User, Gavel, MessageCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'آگهی‌ها', icon: Home, path: '/' },
    { id: 'auctions', label: 'حراجی', icon: Gavel, path: '/auctions' }, // Changed to Auctions
    { id: 'post', label: 'ثبت آگهی', icon: PlusCircle, path: '/post', isPrimary: true },
    { id: 'chat', label: 'چت', icon: MessageCircle, path: '/chat' },
    { id: 'profile', label: 'حساب من', icon: User, path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe">
      <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-apple-divider dark:border-slate-800" />
      <div className="relative flex justify-around items-center h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          if (item.isPrimary) {
             return (
               <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className="relative -top-5 bg-apple-blue text-white p-4 rounded-full shadow-lg shadow-blue-500/30 transform transition-transform active:scale-95 flex flex-col items-center justify-center"
              >
                <Icon size={28} strokeWidth={2} />
              </button>
             )
          }

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${
                isActive ? 'text-apple-blue' : 'text-gray-400 dark:text-slate-500'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;