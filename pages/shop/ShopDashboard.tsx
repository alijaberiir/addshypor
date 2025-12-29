import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Store, Package, ShoppingBag, Settings, 
  TrendingUp, Users, Eye, PlusCircle, CheckCircle, AlertTriangle 
} from 'lucide-react';

const ShopDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [isVerified, setIsVerified] = useState(false);

  // Simulated Stats
  const stats = {
    views: 12500,
    salesMonth: 45000000,
    ordersPending: 3,
    totalProducts: 24
  };

  useEffect(() => {
    // Check verification status simulation
    setTimeout(() => setIsVerified(true), 1500);
  }, []);

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24 transition-colors">
      
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-16 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
               <ArrowRight size={24} />
            </button>
            <div className="flex flex-col">
               <span className="font-bold text-slate-800 dark:text-white text-sm">موبایل مرکزی</span>
               <span className="text-[10px] text-gray-500 dark:text-gray-400 flex items-center gap-1">
                 {isVerified ? (
                   <span className="text-green-500 flex items-center gap-0.5"><CheckCircle size={10} /> تایید شده</span>
                 ) : (
                   <span className="text-yellow-500 flex items-center gap-0.5"><AlertTriangle size={10} /> در انتظار تایید</span>
                 )}
               </span>
            </div>
         </div>
         <div className="w-10 h-10 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden border border-gray-200 dark:border-slate-600">
            <img src="https://picsum.photos/100/100" className="w-full h-full object-cover" alt="Shop Logo" />
         </div>
      </div>

      <div className="p-4 max-w-4xl mx-auto space-y-6">
        
        {/* Quick Stats Grid (Bento Style) */}
        <div className="grid grid-cols-2 gap-3">
           {/* Monthly Sales */}
           <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-5 rounded-3xl col-span-2 shadow-xl shadow-slate-900/10 dark:shadow-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 dark:bg-black/5 rounded-full blur-3xl -translate-y-10 -translate-x-10"></div>
              <div className="relative z-10">
                 <p className="text-xs text-slate-300 dark:text-slate-500 mb-1 font-bold">فروش این ماه</p>
                 <div className="text-3xl font-black mb-1 dir-ltr text-right">
                    {new Intl.NumberFormat('fa-IR').format(stats.salesMonth)} <span className="text-sm font-normal opacity-70">تومان</span>
                 </div>
                 <div className="flex items-center gap-1 text-[10px] text-green-400 dark:text-green-600 font-bold bg-white/10 dark:bg-black/5 w-fit px-2 py-1 rounded-lg">
                    <TrendingUp size={12} />
                    +۱۵٪ رشد نسبت به ماه قبل
                 </div>
              </div>
           </div>

           {/* Views */}
           <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-xl flex items-center justify-center">
                 <Eye size={20} />
              </div>
              <div>
                 <div className="text-xl font-black text-slate-800 dark:text-white">{new Intl.NumberFormat('fa-IR').format(stats.views)}</div>
                 <p className="text-[10px] text-gray-400 font-bold">بازدید کل فروشگاه</p>
              </div>
           </div>

           {/* Pending Orders */}
           <div onClick={() => navigate('/shop/orders')} className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm flex flex-col justify-between h-32 cursor-pointer active:scale-95 transition-transform">
              <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 text-orange-500 rounded-xl flex items-center justify-center relative">
                 <Package size={20} />
                 {stats.ordersPending > 0 && (
                   <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] flex items-center justify-center font-bold">
                     {stats.ordersPending}
                   </span>
                 )}
              </div>
              <div>
                 <div className="text-xl font-black text-slate-800 dark:text-white">{stats.ordersPending}</div>
                 <p className="text-[10px] text-gray-400 font-bold">سفارشات جدید</p>
              </div>
           </div>
        </div>

        {/* Quick Actions Menu */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
           <button onClick={() => navigate('/post')} className="bg-apple-blue text-white p-4 rounded-2xl flex flex-col items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-transform">
              <PlusCircle size={24} />
              <span className="text-xs font-bold">درج محصول جدید</span>
           </button>

           <button onClick={() => navigate('/shop/orders')} className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 active:scale-[0.98] transition-transform">
              <ShoppingBag size={24} className="text-purple-500" />
              <span className="text-xs font-bold">مدیریت سفارشات</span>
           </button>

           <button 
             onClick={() => navigate('/shop/view/1')} // Redirect to mock shop profile (ID 1)
             className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 active:scale-[0.98] transition-transform"
           >
              <Store size={24} className="text-green-500" />
              <span className="text-xs font-bold">نمایه فروشگاه</span>
           </button>

           <button onClick={() => navigate('/shop/settings')} className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 active:scale-[0.98] transition-transform">
              <Settings size={24} className="text-gray-500" />
              <span className="text-xs font-bold">تنظیمات پیشرفته</span>
           </button>
        </div>

        {/* Recent Products Table Preview */}
        <div>
           <h3 className="font-bold text-slate-800 dark:text-white mb-3 text-sm px-1">آخرین محصولات</h3>
           <div className="bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 overflow-hidden">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 p-3 border-b border-gray-50 dark:border-slate-700 last:border-0">
                   <img src={`https://picsum.photos/100/100?random=${i+20}`} className="w-12 h-12 rounded-xl object-cover bg-gray-100" />
                   <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800 dark:text-white truncate">محصول نمونه شماره {i}</p>
                      <p className="text-[10px] text-gray-400">۲۵۰ بازدید • ۵ فروش</p>
                   </div>
                   <div className="font-bold text-sm text-slate-800 dark:text-white">۱۲۰,۰۰۰ ت</div>
                </div>
              ))}
              <button 
                onClick={() => navigate('/shop/view/1')} // Use the profile page as the "view all products" view for now
                className="w-full py-3 text-center text-xs font-bold text-apple-blue"
              >
                مشاهده همه محصولات
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ShopDashboard;