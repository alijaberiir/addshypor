import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bell, Moon, Lock, Smartphone } from 'lucide-react';
import Switch from '../../components/ui/Switch';
import { useToast } from '../../contexts/ToastContext';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [settings, setSettings] = useState({
    pushNotif: true,
    emailNotif: false,
    darkMode: document.documentElement.classList.contains('dark'),
    privacyMode: true,
  });

  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const handleToggle = (key: keyof typeof settings, label: string) => {
    const newVal = !settings[key];
    setSettings({ ...settings, [key]: newVal });
    showToast(
      `${label} ${newVal ? 'فعال' : 'غیرفعال'} شد`,
      newVal ? 'success' : 'info'
    );
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 transition-colors">
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">تنظیمات</span>
      </div>

      <div className="p-4 space-y-6">
        
        {/* Notification Group */}
        <div>
           <h3 className="text-gray-400 text-xs font-bold mb-2 pr-4 uppercase tracking-wider">اعلان‌ها</h3>
           <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden divide-y divide-gray-100 dark:divide-slate-700">
             <div className="p-4 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white">
                   <Bell size={18} />
                 </div>
                 <span className="font-medium text-slate-700 dark:text-slate-200">اعلان‌های برنامه‌</span>
               </div>
               <Switch 
                 checked={settings.pushNotif} 
                 onChange={() => handleToggle('pushNotif', 'اعلان‌های برنامه')} 
               />
             </div>
             <div className="p-4 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                   <Smartphone size={18} />
                 </div>
                 <span className="font-medium text-slate-700 dark:text-slate-200">پیامک‌های اطلاع‌رسانی</span>
               </div>
               <Switch 
                 checked={settings.emailNotif} 
                 onChange={() => handleToggle('emailNotif', 'پیامک‌های اطلاع‌رسانی')} 
               />
             </div>
           </div>
        </div>

        {/* Appearance Group */}
        <div>
           <h3 className="text-gray-400 text-xs font-bold mb-2 pr-4 uppercase tracking-wider">ظاهر و حریم خصوصی</h3>
           <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden divide-y divide-gray-100 dark:divide-slate-700">
             <div className="p-4 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-slate-800 dark:bg-slate-600 rounded-lg flex items-center justify-center text-white">
                   <Moon size={18} />
                 </div>
                 <span className="font-medium text-slate-700 dark:text-slate-200">حالت شب</span>
               </div>
               <Switch 
                 checked={settings.darkMode} 
                 onChange={() => handleToggle('darkMode', 'حالت شب')} 
               />
             </div>
             <div className="p-4 flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">
                   <Lock size={18} />
                 </div>
                 <span className="font-medium text-slate-700 dark:text-slate-200">نمایش شماره تماس</span>
               </div>
               <Switch 
                 checked={settings.privacyMode} 
                 onChange={() => handleToggle('privacyMode', 'نمایش شماره تماس')} 
               />
             </div>
           </div>
           <p className="text-[10px] text-gray-400 pr-4 mt-2 leading-4">
             در صورت غیرفعال کردن نمایش شماره تماس، کاربران تنها از طریق چت می‌توانند با شما در ارتباط باشند.
           </p>
        </div>

      </div>
    </div>
  );
};

export default Settings;