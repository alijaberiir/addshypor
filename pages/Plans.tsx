import React from 'react';
import { ArrowRight, Zap, TrendingUp, Crown, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

const Plans: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handlePurchase = (planName: string) => {
    // In a real app, this would trigger a payment gateway
    showToast(`طرح ${planName} با موفقیت خریداری شد`, 'success');
    navigate('/profile/my-ads');
  };

  return (
    <div className="min-h-screen bg-apple-bg pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-apple-divider px-4 h-14 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 -mr-2 text-slate-600 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800">افزایش بازدید</span>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-6">
        <div className="text-center py-4">
          <h1 className="text-2xl font-black text-slate-900 mb-2">دیده شدن را تجربه کنید!</h1>
          <p className="text-gray-500 text-sm">با خرید بسته‌های ارتقاء، آگهی شما سریع‌تر فروش می‌رود.</p>
        </div>

        {/* Nardeban (Ladder) */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-24 h-24 bg-blue-500/10 rounded-br-full -translate-x-4 -translate-y-4"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                <TrendingUp size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800">نردبان</h3>
                <span className="text-xs text-gray-400">بازگشت به ابتدای لیست</span>
              </div>
            </div>
            <div className="text-left">
              <span className="block font-bold text-lg text-slate-900">۱۵,۰۰۰</span>
              <span className="text-[10px] text-gray-400">تومان</span>
            </div>
          </div>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle2 size={16} className="text-green-500" />
              آگهی شما هم‌اکنون به عنوان آگهی تازه ثبت می‌شود.
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle2 size={16} className="text-green-500" />
              حفظ موقعیت تا زمان ثبت آگهی‌های جدید.
            </li>
          </ul>
          <button 
            onClick={() => handlePurchase('نردبان')}
            className="w-full py-3 rounded-xl bg-blue-50 text-blue-600 font-bold active:scale-95 transition-transform hover:bg-blue-100"
          >
            انتخاب نردبان
          </button>
        </div>

        {/* Fouri (Urgent) */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-red-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm">
            پیشنهاد ویژه
          </div>
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800">فوری</h3>
                <span className="text-xs text-gray-400">۳ روز برچسب فوری</span>
              </div>
            </div>
            <div className="text-left">
              <span className="block font-bold text-lg text-slate-900">۴۵,۰۰۰</span>
              <span className="text-[10px] text-gray-400">تومان</span>
            </div>
          </div>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle2 size={16} className="text-green-500" />
              نمایش متمایز با برچسب قرمز "فوری".
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle2 size={16} className="text-green-500" />
              نمایش در بخش آگهی‌های ویژه صفحه اصلی.
            </li>
          </ul>
          <button 
            onClick={() => handlePurchase('فوری')}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-bold shadow-lg shadow-red-500/30 active:scale-95 transition-transform"
          >
            خرید نشان فوری
          </button>
        </div>

        {/* VIP */}
        <div className="bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-700 relative overflow-hidden text-white">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500/20 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-500/20 text-yellow-400 rounded-2xl flex items-center justify-center border border-yellow-500/30">
                <Crown size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">VIP + تایید هویت</h3>
                <span className="text-xs text-gray-400">پکیج کامل حرفه‌ای</span>
              </div>
            </div>
            <div className="text-left">
              <span className="block font-bold text-lg text-white">۱۲۰,۰۰۰</span>
              <span className="text-[10px] text-gray-400">تومان</span>
            </div>
          </div>
          <ul className="space-y-2 mb-6 relative z-10">
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <CheckCircle2 size={16} className="text-yellow-400" />
              شامل نردبان + فوری (۷ روز).
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <CheckCircle2 size={16} className="text-yellow-400" />
              دریافت تیک آبی تایید هویت (Verified).
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <CheckCircle2 size={16} className="text-yellow-400" />
              اولویت بالاتر در جستجوها.
            </li>
          </ul>
          <button 
            onClick={() => handlePurchase('VIP')}
            className="w-full py-3 rounded-xl bg-yellow-500 text-slate-900 font-bold shadow-lg shadow-yellow-500/20 active:scale-95 transition-transform relative z-10"
          >
            فعال‌سازی VIP
          </button>
        </div>

      </div>
    </div>
  );
};

export default Plans;