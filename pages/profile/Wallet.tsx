import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, ArrowUpRight, ArrowDownLeft, History } from 'lucide-react';

const Wallet: React.FC = () => {
  const navigate = useNavigate();
  const balance = 250000;
  
  const transactions = [
    { id: 1, title: 'شارژ کیف پول', amount: 500000, date: '۱۴۰۲/۱۰/۱۵', type: 'deposit' },
    { id: 2, title: 'خرید پلن نردبان', amount: 15000, date: '۱۴۰۲/۱۰/۱۲', type: 'withdraw' },
    { id: 3, title: 'خرید پلن فوری', amount: 45000, date: '۱۴۰۲/۱۰/۱۰', type: 'withdraw' },
    { id: 4, title: 'هدیه دعوت از دوستان', amount: 20000, date: '۱۴۰۲/۰۹/۲۵', type: 'deposit' },
  ];

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900">
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">کیف پول من</span>
      </div>

      <div className="p-4 space-y-6">
        
        {/* Card */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-10 translate-x-10"></div>
           <p className="text-sm text-slate-300 mb-1">موجودی فعلی</p>
           <div className="text-3xl font-black mb-6 flex items-baseline gap-2 dir-ltr">
             {new Intl.NumberFormat('fa-IR').format(balance)}
             <span className="text-sm font-normal text-slate-400">تومان</span>
           </div>
           
           <button className="w-full bg-apple-blue hover:bg-blue-600 transition-colors py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transform">
             <Plus size={20} />
             افزایش موجودی
           </button>
        </div>

        {/* History */}
        <div>
           <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
             <History size={18} className="text-gray-400" />
             تراکنش‌های اخیر
           </h3>
           <div className="space-y-3">
             {transactions.map(tx => (
               <div key={tx.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex items-center justify-between border border-gray-100 dark:border-slate-700 shadow-sm">
                 <div className="flex items-center gap-3">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                     tx.type === 'deposit' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-red-100 dark:bg-red-900/30 text-red-500'
                   }`}>
                     {tx.type === 'deposit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-800 dark:text-white text-sm">{tx.title}</h4>
                     <span className="text-xs text-gray-400">{tx.date}</span>
                   </div>
                 </div>
                 <div className={`font-bold text-sm ${tx.type === 'deposit' ? 'text-green-600' : 'text-slate-800 dark:text-slate-200'}`}>
                   {tx.type === 'deposit' ? '+' : '-'}{new Intl.NumberFormat('fa-IR').format(tx.amount)}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;