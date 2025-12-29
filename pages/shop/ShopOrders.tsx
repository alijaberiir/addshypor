import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Package, Clock, CheckCircle, Truck, FileText, ChevronDown } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';

interface Order {
  id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  date: string;
  items: number;
}

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-1001', customer: 'علی رضایی', amount: 1500000, status: 'pending', date: '۱۴۰۲/۱۰/۲۰', items: 2 },
  { id: 'ORD-1002', customer: 'مریم کاظمی', amount: 320000, status: 'processing', date: '۱۴۰۲/۱۰/۱۹', items: 1 },
  { id: 'ORD-1003', customer: 'حسین احمدی', amount: 5600000, status: 'shipped', date: '۱۴۰۲/۱۰/۱۸', items: 3 },
  { id: 'ORD-1004', customer: 'زهرا نوری', amount: 890000, status: 'delivered', date: '۱۴۰۲/۱۰/۱۵', items: 1 },
];

const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  };
  
  const labels = {
    pending: 'در انتظار تایید',
    processing: 'در حال پردازش',
    shipped: 'ارسال شده',
    delivered: 'تحویل شده',
  };

  return (
    <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};

const ShopOrders: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleInvoice = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast('فاکتور سفارش صادر و دانلود شد.', 'success');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center justify-between">
        <button onClick={() => navigate('/shop/dashboard')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">سفارشات</span>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-4 max-w-2xl mx-auto">
         {MOCK_ORDERS.map(order => (
           <div key={order.id} className="bg-white dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 overflow-hidden shadow-sm transition-all">
             <div 
               onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
               className="p-4 flex items-center justify-between cursor-pointer"
             >
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-gray-50 dark:bg-slate-700 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400">
                      <Package size={20} />
                   </div>
                   <div>
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">{order.customer}</h4>
                      <p className="text-xs text-gray-400 mt-0.5 font-mono">{order.id} • {order.items} کالا</p>
                   </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <StatusBadge status={order.status} />
                   <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{new Intl.NumberFormat('fa-IR').format(order.amount)} ت</span>
                </div>
             </div>
             
             {/* Expanded Details */}
             {expandedId === order.id && (
               <div className="bg-gray-50 dark:bg-slate-800/50 p-4 border-t border-gray-100 dark:border-slate-700 animate-[fadeIn_0.3s]">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                     <span>تاریخ سفارش: {order.date}</span>
                     <span>ساعت: ۱۴:۳۰</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                     <button className="bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 py-2 rounded-xl border border-gray-200 dark:border-slate-600 text-xs font-bold">
                        تغییر وضعیت
                     </button>
                     <button 
                       onClick={handleInvoice}
                       className="bg-apple-blue text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-md shadow-blue-500/20"
                     >
                        <FileText size={14} />
                        صدور فاکتور
                     </button>
                  </div>
               </div>
             )}
           </div>
         ))}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default ShopOrders;