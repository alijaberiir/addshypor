import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock } from 'lucide-react';

const Payments: React.FC = () => {
  const navigate = useNavigate();

  const transactions = [
    { id: 1, title: 'ارتقاء آگهی به فوری', amount: 45000, date: '۱۴۰۲/۱۰/۱۲', status: 'success' },
    { id: 2, title: 'تمدید آگهی', amount: 20000, date: '۱۴۰۲/۰۹/۰۵', status: 'success' },
    { id: 3, title: 'نردبان آگهی', amount: 15000, date: '۱۴۰۲/۰۸/۲۲', status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-apple-bg">
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-apple-divider px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800">پرداخت‌های من</span>
      </div>

      <div className="p-4 space-y-3">
        {transactions.map((tx) => (
          <div key={tx.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                tx.status === 'success' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
              }`}>
                {tx.status === 'success' ? <CheckCircle size={20} /> : <Clock size={20} />}
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">{tx.title}</h4>
                <span className="text-xs text-gray-400">{tx.date}</span>
              </div>
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-800 text-sm">
                {new Intl.NumberFormat('fa-IR').format(tx.amount)}
              </div>
              <span className="text-[10px] text-gray-400">تومان</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Payments;