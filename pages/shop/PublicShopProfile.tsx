import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, MapPin, Phone, Star, Share2, CheckCircle, Store, Filter } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { Product, Category } from '../../types';
import { useToast } from '../../contexts/ToastContext';

// Mock Data for the Shop
const SHOP_INFO = {
  id: '1',
  name: 'موبایل مرکزی',
  logo: 'https://picsum.photos/100/100?random=100',
  cover: 'https://picsum.photos/800/300?random=101',
  rating: 4.8,
  followers: 1250,
  address: 'کرج، چهارراه طالقانی، برج طالقانی، طبقه همکف',
  phone: '۰۲۶-۳۲۲۲۰۰۰۰',
  description: 'مرکز تخصصی خرید و فروش انواع گوشی‌های موبایل و لوازم جانبی اورجینال. با ضمانت اصالت کالا و ۷ روز مهلت تست.',
  isVerified: true,
  joinedDate: '۱۴۰۰/۰۵/۱۰'
};

// Mock Products for this Shop
const SHOP_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'آیفون ۱۳ پرومکس ۲۵۶ گیگابایت',
    price: 65000000,
    location: 'کرج، طالقانی',
    timeAgo: '۲ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=1',
    category: Category.ELECTRONICS,
    isVerified: true
  },
  {
    id: '2',
    title: 'سامسونگ S23 Ultra',
    price: 48000000,
    location: 'کرج، طالقانی',
    timeAgo: '۵ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=20',
    category: Category.ELECTRONICS,
    isVerified: true
  },
  {
    id: '3',
    title: 'ایرپاد پرو ۲',
    price: 8500000,
    location: 'کرج، طالقانی',
    timeAgo: '۱ روز پیش',
    imageUrl: 'https://picsum.photos/400/400?random=30',
    category: Category.ELECTRONICS,
  },
  {
    id: '4',
    title: 'قاب سیلیکونی آیفون',
    price: 250000,
    location: 'کرج، طالقانی',
    timeAgo: '۲ روز پیش',
    imageUrl: 'https://picsum.photos/400/400?random=40',
    category: Category.ELECTRONICS,
  }
];

const PublicShopProfile: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { showToast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'products' | 'info'>('products');

  const filteredProducts = SHOP_PRODUCTS.filter(p => p.title.includes(searchQuery));

  const handleFollow = () => {
    showToast('شما این فروشگاه را دنبال کردید', 'success');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('لینک فروشگاه کپی شد', 'success');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-20">
      
      {/* Hero / Cover */}
      <div className="relative h-48 md:h-64 bg-slate-200">
        <img src={SHOP_INFO.cover} className="w-full h-full object-cover" alt="Cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
           <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-95 transition-transform">
             <ArrowRight size={20} />
           </button>
           <button onClick={handleShare} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-95 transition-transform">
             <Share2 size={20} />
           </button>
        </div>

        {/* Shop Info Header */}
        <div className="absolute -bottom-12 right-0 left-0 px-6 flex items-end justify-between">
           <div className="flex items-end gap-4">
              <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-3xl p-1 shadow-lg">
                 <img src={SHOP_INFO.logo} className="w-full h-full object-cover rounded-2xl bg-gray-100" alt="Logo" />
              </div>
              <div className="mb-3 md:mb-4">
                 <h1 className="text-xl md:text-2xl font-black text-white drop-shadow-md flex items-center gap-2">
                   {SHOP_INFO.name}
                   {SHOP_INFO.isVerified && <CheckCircle className="text-blue-400 fill-white dark:fill-slate-900" size={20} />}
                 </h1>
                 <div className="flex items-center gap-2 text-white/90 text-xs font-bold mt-1">
                    <span className="flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-lg backdrop-blur-sm">
                       <Star size={12} className="text-yellow-400 fill-yellow-400" />
                       {SHOP_INFO.rating}
                    </span>
                    <span className="flex items-center gap-1">
                       • {new Intl.NumberFormat('fa-IR').format(SHOP_INFO.followers)} دنبال‌کننده
                    </span>
                 </div>
              </div>
           </div>
           
           <button 
             onClick={handleFollow}
             className="mb-3 md:mb-4 bg-apple-blue text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/30 active:scale-95 transition-transform"
           >
             دنبال کردن
           </button>
        </div>
      </div>

      {/* Spacing for Header overlap */}
      <div className="pt-16 px-4">
         
         {/* Tabs */}
         <div className="flex items-center gap-6 border-b border-gray-100 dark:border-slate-700 mb-4">
            <button 
              onClick={() => setActiveTab('products')}
              className={`pb-3 text-sm font-bold transition-colors relative ${activeTab === 'products' ? 'text-slate-800 dark:text-white' : 'text-gray-400'}`}
            >
               محصولات
               {activeTab === 'products' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-800 dark:bg-white rounded-t-full"></div>}
            </button>
            <button 
              onClick={() => setActiveTab('info')}
              className={`pb-3 text-sm font-bold transition-colors relative ${activeTab === 'info' ? 'text-slate-800 dark:text-white' : 'text-gray-400'}`}
            >
               درباره فروشگاه
               {activeTab === 'info' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-800 dark:bg-white rounded-t-full"></div>}
            </button>
         </div>

         {activeTab === 'products' && (
           <div className="animate-[fadeIn_0.3s_ease-out]">
              {/* Search In Shop */}
              <div className="relative mb-6">
                <input 
                  type="text" 
                  placeholder={`جستجو در ${SHOP_INFO.name}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 h-12 rounded-2xl pr-11 pl-4 border border-gray-100 dark:border-slate-700 focus:border-apple-blue focus:ring-2 focus:ring-apple-blue/10 outline-none text-sm transition-all dark:text-white"
                />
                <Search className="absolute right-4 top-3.5 text-gray-400" size={18} />
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                 {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                 ))}
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                   <Store size={48} className="mx-auto mb-3 opacity-20" />
                   <p>محصولی یافت نشد</p>
                </div>
              )}
           </div>
         )}

         {activeTab === 'info' && (
           <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
              <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-gray-100 dark:border-slate-700">
                 <h3 className="font-bold text-slate-800 dark:text-white mb-3">درباره ما</h3>
                 <p className="text-sm text-gray-500 dark:text-gray-400 leading-7 text-justify">
                   {SHOP_INFO.description}
                 </p>
              </div>

              <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-gray-100 dark:border-slate-700 space-y-4">
                 <div className="flex items-start gap-3">
                    <MapPin className="text-apple-blue shrink-0 mt-0.5" size={20} />
                    <div>
                       <span className="block text-xs font-bold text-gray-400 mb-1">آدرس فروشگاه</span>
                       <p className="text-sm text-slate-800 dark:text-white">{SHOP_INFO.address}</p>
                    </div>
                 </div>
                 <div className="h-px bg-gray-50 dark:bg-slate-700" />
                 <div className="flex items-start gap-3">
                    <Phone className="text-green-500 shrink-0 mt-0.5" size={20} />
                    <div>
                       <span className="block text-xs font-bold text-gray-400 mb-1">شماره تماس</span>
                       <p className="text-sm text-slate-800 dark:text-white dir-ltr text-right">{SHOP_INFO.phone}</p>
                    </div>
                 </div>
              </div>
           </div>
         )}
      </div>
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default PublicShopProfile;