import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Edit3, Trash2, Eye, Clock, TrendingUp, AlertTriangle, X } from 'lucide-react';
import { Product, Category } from '../../types';
import { useToast } from '../../contexts/ToastContext';

// Mock data needs to be stateful to simulate delete
const INITIAL_ADS: Product[] = [
  {
    id: '1',
    title: 'آیفون ۱۳ پرومکس ۲۵۶ گیگابایت',
    price: 65000000,
    location: 'کرج، عظیمیه',
    timeAgo: 'لحظاتی پیش',
    imageUrl: 'https://picsum.photos/400/400?random=1',
    category: Category.ELECTRONICS,
    isUrgent: true,
    isVerified: true
  },
  {
    id: '4',
    title: 'مبل راحتی ۷ نفره ترک',
    price: 15000000,
    location: 'کرج، مهرشهر',
    timeAgo: '۲ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=4',
    category: Category.HOME,
  }
];

const MyAds: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [ads, setAds] = useState(INITIAL_ADS);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; id: string | null }>({
    isOpen: false,
    id: null
  });

  const promptDelete = (id: string) => {
    setDeleteModal({ isOpen: true, id });
  };

  const confirmDelete = () => {
    if (deleteModal.id) {
      setAds(ads.filter(ad => ad.id !== deleteModal.id));
      showToast('آگهی با موفقیت حذف شد', 'success');
      setDeleteModal({ isOpen: false, id: null });
    }
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 transition-colors">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800 dark:text-white">آگهی‌های من</span>
      </div>

      <div className="p-4 space-y-4">
        {ads.map((ad) => (
          <div key={ad.id} className="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-gray-100/50 dark:border-slate-700">
            <div className="flex gap-4">
              <img src={ad.imageUrl} alt={ad.title} className="w-20 h-20 rounded-2xl object-cover bg-gray-50 dark:bg-slate-700 shadow-inner" />
              <div className="flex-1 min-w-0 py-1 flex flex-col justify-between">
                <h3 className="font-bold text-slate-800 dark:text-white text-sm line-clamp-2 leading-6">{ad.title}</h3>
                <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {ad.timeAgo}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} />
                    ۱۲۳ بازدید
                  </span>
                  {ad.isVerified && <span className="text-blue-500 font-bold">تایید شده</span>}
                </div>
              </div>
            </div>
            
            <div className="h-px bg-gray-50 dark:bg-slate-700 my-3" />
            
            <div className="flex justify-between items-center">
               <span className="font-bold text-slate-900 dark:text-white text-sm">
                 {new Intl.NumberFormat('fa-IR').format(ad.price)} <span className="text-[10px] text-gray-400 font-normal">تومان</span>
               </span>
               <div className="flex gap-2">
                 {/* Boost Button */}
                 <button 
                   onClick={() => navigate('/plans')}
                   className="h-8 px-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center gap-1 hover:bg-blue-100 transition-colors"
                 >
                   <TrendingUp size={14} />
                   ارتقا
                 </button>
                 <div className="w-px h-8 bg-gray-100 dark:bg-slate-700 mx-1"></div>
                 <button 
                   onClick={() => navigate(`/profile/edit-ad/${ad.id}`)}
                   className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-gray-100 transition-colors"
                 >
                   <Edit3 size={16} />
                 </button>
                 <button 
                   onClick={() => promptDelete(ad.id)}
                   className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-red-50 hover:text-red-500 transition-colors"
                 >
                   <Trash2 size={16} />
                 </button>
               </div>
            </div>
          </div>
        ))}

        {ads.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            هنوز آگهی ثبت نکرده‌اید
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity" 
            onClick={() => setDeleteModal({ isOpen: false, id: null })}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-white dark:bg-slate-800 rounded-3xl p-6 z-[70] shadow-2xl animate-[scaleIn_0.2s_ease-out] border border-gray-100 dark:border-slate-700">
             <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
               <AlertTriangle size={24} />
             </div>
             <h3 className="text-lg font-black text-slate-900 dark:text-white text-center mb-2">حذف آگهی</h3>
             <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6 leading-6">
               آیا از حذف این آگهی مطمئن هستید؟ <br/> این عملیات غیرقابل بازگشت است.
             </p>
             <div className="flex gap-3">
               <button 
                 onClick={() => setDeleteModal({ isOpen: false, id: null })}
                 className="flex-1 py-3 bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl active:scale-95 transition-transform"
               >
                 انصراف
               </button>
               <button 
                 onClick={confirmDelete}
                 className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl shadow-lg shadow-red-500/30 active:scale-95 transition-transform"
               >
                 حذف کن
               </button>
             </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </div>
  );
};

export default MyAds;