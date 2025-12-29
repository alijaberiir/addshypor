import React, { useState } from 'react';
import { ArrowRight, Share2, Heart, MapPin, Phone, MessageCircle, AlertTriangle, ShieldAlert, X } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Mock single product data based on ID (simplified)
  const product = {
    id,
    title: 'آیفون ۱۳ پرومکس ۲۵۶ گیگابایت سلامت باتری ۹۸٪',
    price: 65000000,
    location: 'کرج، عظیمیه',
    timeAgo: 'لحظاتی پیش',
    description: 'گوشی بسیار تمیز و بدون خط و خش. سلامت باتری ۹۸ درصد واقعی. پارت نامبر ZAA. به همراه جعبه و لوازم جانبی اصلی. انتقال مالکیت در لحظه انجام می‌شود. فقط نقد.',
    images: [
      'https://picsum.photos/600/600?random=1',
      'https://picsum.photos/600/600?random=10',
      'https://picsum.photos/600/600?random=11'
    ],
    seller: 'مهرداد محمدی',
    specs: [
      { key: 'برند', value: 'اپل' },
      { key: 'مدل', value: 'iPhone 13 Pro Max' },
      { key: 'حافظه', value: '256 GB' },
      { key: 'رم', value: '6 GB' },
    ]
  };

  const handleShare = async () => {
    // Validate URL to prevent "Invalid URL" error
    let shareUrl = window.location.href;
    if (!shareUrl.startsWith('http')) {
      shareUrl = `https://sheypoor-minimal.com/product/${id}`;
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: `فروش ${product.title} در شیپور مینیمال`,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Share cancelled or failed:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('لینک آگهی کپی شد', 'success');
      } catch (err) {
        showToast('مرورگر شما از اشتراک گذاری پشتیبانی نمی‌کند', 'error');
      }
    }
  };

  const handleCall = () => {
    setIsContactModalOpen(false);
    window.location.href = 'tel:09123456789';
  };

  return (
    <div className="bg-white dark:bg-slate-900 min-h-screen pb-24 transition-colors">
      {/* Sticky Header */}
      <div className="fixed top-0 left-0 right-0 z-30 flex justify-between items-center p-4 bg-transparent via-transparent to-transparent pointer-events-none">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm text-slate-700 dark:text-slate-200 pointer-events-auto active:scale-95 transition-transform border border-gray-100 dark:border-slate-700">
          <ArrowRight size={20} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button 
            onClick={handleShare}
            className="w-10 h-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm text-slate-700 dark:text-slate-200 active:scale-90 transition-transform border border-gray-100 dark:border-slate-700"
          >
            <Share2 size={20} />
          </button>
          <button className="w-10 h-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm text-slate-700 dark:text-slate-200 active:scale-90 transition-transform border border-gray-100 dark:border-slate-700">
            <Heart size={20} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto md:pt-20 md:px-6">
        <div className="md:grid md:grid-cols-2 md:gap-8">
          
          {/* Image Gallery Column */}
          <div className="w-full md:rounded-3xl overflow-hidden bg-gray-100 dark:bg-slate-800 relative group">
            <div className="w-full h-[400px] md:h-[500px] bg-gray-100 dark:bg-slate-800 overflow-x-auto flex snap-x snap-mandatory no-scrollbar">
              {product.images.map((img, i) => (
                <img 
                  key={i} 
                  src={img} 
                  alt="product" 
                  className="w-full h-full object-cover flex-shrink-0 snap-center md:rounded-3xl" 
                />
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div className="max-w-md mx-auto md:max-w-none md:mx-0 -mt-6 md:mt-0 relative bg-white dark:bg-slate-900 rounded-t-3xl md:rounded-3xl p-6 shadow-[0_-4px_20px_-2px_rgba(0,0,0,0.1)] dark:shadow-none border-t border-transparent dark:border-slate-800 md:border-none md:shadow-none">
            {/* Title & Price */}
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded-md">{product.timeAgo} در {product.location}</span>
              </div>
              <h1 className="text-xl font-black text-slate-900 dark:text-white leading-snug mb-3">{product.title}</h1>
              <div className="text-2xl font-bold text-apple-blue">
                {new Intl.NumberFormat('fa-IR').format(product.price)} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">تومان</span>
              </div>
            </div>

            <div className="w-full h-px bg-gray-100 dark:bg-slate-800 mb-6" />

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {product.specs.map((spec, idx) => (
                <div key={idx} className="bg-gray-50 dark:bg-slate-800 p-3 rounded-xl flex flex-col items-center justify-center text-center">
                  <span className="text-xs text-gray-400 mb-1">{spec.key}</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-white">{spec.value}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="font-bold text-slate-900 dark:text-white mb-3 text-lg">توضیحات</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-7 text-sm text-justify">
                {product.description}
              </p>
            </div>

            {/* Map Placeholder */}
            <div className="mb-8">
              <h2 className="font-bold text-slate-900 dark:text-white mb-3 text-lg flex items-center gap-2">
                <MapPin size={18} className="text-apple-blue"/>
                موقعیت مکانی
              </h2>
              <div className="w-full h-32 bg-blue-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center border border-blue-100 dark:border-slate-700">
                <span className="text-blue-400 text-sm font-medium">نقشه بارگذاری نشد</span>
              </div>
            </div>

            {/* Safety Warning */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-900/30 p-4 rounded-xl flex gap-3 mb-24 md:mb-0">
              <AlertTriangle className="text-yellow-600 dark:text-yellow-500 flex-shrink-0" size={24} />
              <p className="text-xs text-yellow-800 dark:text-yellow-400 leading-5">
                هشدارهای پلیس فتا را جدی بگیرید. لطفا پیش از انجام معامله و اطمینان از صحت کالا، هیچ مبلغی پرداخت نکنید.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 pb-safe z-40 md:sticky md:bottom-0">
        <div className="max-w-md mx-auto md:max-w-6xl flex gap-3">
          <button 
            onClick={() => setIsContactModalOpen(true)}
            className="flex-1 bg-apple-blue text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 active:scale-95 transition-transform"
          >
            <Phone size={20} />
            تماس با فروشنده
          </button>
          <button 
            onClick={() => navigate('/chat/123')}
            className="flex-1 bg-gray-100 dark:bg-slate-800 text-slate-800 dark:text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <MessageCircle size={20} />
            چت
          </button>
        </div>
      </div>

      {/* Contact Warning Modal */}
      {isContactModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]" onClick={() => setIsContactModalOpen(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-white dark:bg-slate-800 rounded-3xl p-6 z-[70] shadow-2xl animate-[scaleIn_0.2s_ease-out] border border-gray-100 dark:border-slate-700">
             <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-sm">
               <ShieldAlert size={32} />
             </div>
             
             <h3 className="text-xl font-black text-slate-900 dark:text-white text-center mb-3">هشدار امنیتی</h3>
             
             <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-6 leading-6">
               لطفاً پیش از انجام معامله و اطمینان از صحت کالا، 
               <span className="font-bold text-red-500"> هیچ مبلغی تحت عنوان بیعانه پرداخت نکنید. </span>
               شیپور هیچگونه منفعتی در معامله شما ندارد.
             </p>

             <div className="flex flex-col gap-3">
               <button 
                 onClick={handleCall}
                 className="w-full py-3.5 bg-apple-blue text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 active:scale-95 transition-transform flex items-center justify-center gap-2"
               >
                 <Phone size={18} />
                 متوجه شدم، تماس بگیر
               </button>
               <button 
                 onClick={() => setIsContactModalOpen(false)}
                 className="w-full py-3.5 bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl active:scale-95 transition-transform"
               >
                 انصراف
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

export default ProductDetail;