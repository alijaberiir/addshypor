import React, { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Settings, Heart, FileText, CreditCard, LogOut, ChevronLeft, ShieldQuestion, TrendingUp, Wallet, Gift, Pencil, Eye, Star, Store } from 'lucide-react';

const Profile: React.FC = () => {
  const { isAuthenticated, phoneNumber, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const handleShopClick = () => {
    // Check if shop exists (Simulated logic)
    const hasShop = localStorage.getItem('has_shop');
    if (hasShop) {
        navigate('/shop/dashboard');
    } else {
        navigate('/shop/register');
    }
  };

  const menuItems = [
    { icon: FileText, label: 'آگهی‌های من', color: 'bg-blue-500', path: '/profile/my-ads' },
    { icon: TrendingUp, label: 'افزایش بازدید (پلن‌ها)', color: 'bg-purple-500', path: '/plans' },
    { icon: Wallet, label: 'کیف پول من', color: 'bg-green-600', path: '/profile/wallet' },
    { icon: Gift, label: 'کد معرف و جوایز', color: 'bg-pink-500', path: '/profile/referral' },
    { icon: Heart, label: 'نشان‌شده‌ها', color: 'bg-red-500', path: '/profile/favorites' },
    { icon: CreditCard, label: 'پرداخت‌های من', color: 'bg-indigo-500', path: '/profile/payments' },
    { icon: ShieldQuestion, label: 'پشتیبانی و قوانین', color: 'bg-orange-500', path: '/profile/support' },
    { icon: Settings, label: 'تنظیمات', color: 'bg-gray-500', path: '/profile/settings' },
  ];

  return (
    <div className="bg-apple-bg dark:bg-slate-900 min-h-screen pb-24 pt-12 px-4 transition-colors">
      <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-6 px-2">حساب من</h1>

      {/* User Card */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm mb-6 flex items-center justify-between border border-white/50 dark:border-slate-700 relative">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center text-gray-400 dark:text-gray-500 border-2 border-white dark:border-slate-600 shadow-sm">
            <User size={32} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">کاربر شیپور</h2>
            <p className="text-gray-400 text-sm font-mono dir-ltr text-right">{phoneNumber}</p>
          </div>
        </div>
        <button 
          onClick={() => navigate('/profile/edit-profile')}
          className="w-10 h-10 bg-gray-50 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm border border-gray-100 dark:border-slate-600 active:scale-95 transition-transform"
        >
          <Pencil size={18} />
        </button>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 gap-4 mb-6">
         {/* Views */}
         <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-1 text-gray-400 text-xs font-bold uppercase tracking-wider">
               <Eye size={14} />
               <span>بازدید کل</span>
            </div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">۱,۲۴۵</div>
            <div className="text-[10px] text-green-500 font-bold bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full">+۱۲٪</div>
         </div>
         
         {/* Score */}
         <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-1 text-gray-400 text-xs font-bold uppercase tracking-wider">
               <Star size={14} />
               <span>امتیاز شما</span>
            </div>
            <div className="text-2xl font-black text-slate-800 dark:text-white">۴.۸</div>
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden mt-1 max-w-[80px]">
               <div className="h-full bg-yellow-400 w-[90%] rounded-full"></div>
            </div>
         </div>
      </div>

      {/* Shop Banner (New Feature) */}
      <div 
        onClick={handleShopClick}
        className="mb-6 bg-gradient-to-r from-slate-800 to-slate-900 dark:from-indigo-600 dark:to-blue-600 rounded-3xl p-5 shadow-lg shadow-slate-900/20 text-white cursor-pointer active:scale-[0.98] transition-transform relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 -translate-x-1/2"></div>
        <div className="flex items-center justify-between relative z-10">
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
               <Store size={24} className="text-white" />
             </div>
             <div>
               <h3 className="font-bold text-lg">فروشگاه من</h3>
               <p className="text-xs text-slate-300 dark:text-blue-100">مدیریت محصولات، سفارشات و آمار</p>
             </div>
           </div>
           <ChevronLeft size={20} className="text-white/50" />
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm overflow-hidden border border-white/50 dark:border-slate-700">
        {menuItems.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => navigate(item.path)}
            className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-slate-700 last:border-0 active:bg-gray-50 dark:active:bg-slate-700 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center text-white shadow-sm shadow-${item.color.split('-')[1]}-500/20`}>
                <item.icon size={16} />
              </div>
              <span className="font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
            </div>
            <ChevronLeft size={18} className="text-gray-300 dark:text-slate-600" />
          </div>
        ))}
      </div>

      <button 
        onClick={() => {
          logout();
          navigate('/');
        }}
        className="mt-6 w-full bg-white dark:bg-slate-800 text-red-500 font-bold p-4 rounded-2xl shadow-sm border border-white/50 dark:border-slate-700 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
      >
        <LogOut size={20} />
        خروج از حساب
      </button>
    </div>
  );
};

export default Profile;