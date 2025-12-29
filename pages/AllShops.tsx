import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Store } from 'lucide-react';
import { Shop } from '../types';
import ShopCard from '../components/ShopCard';

// Extended Mock Data for All Shops page
const ALL_SHOPS: Shop[] = [
  {
    id: '1',
    name: 'موبایل مرکزی',
    logo: 'https://picsum.photos/100/100?random=100',
    rating: 4.8,
    category: 'الکترونیک',
    followers: 1200,
    isVerified: true
  },
  {
    id: '2',
    name: 'گالری مبل کلاسیک',
    logo: 'https://picsum.photos/100/100?random=102',
    rating: 4.5,
    category: 'خانه',
    followers: 850,
    isVerified: true
  },
  {
    id: '3',
    name: 'اتو گالری البرز',
    logo: 'https://picsum.photos/100/100?random=103',
    rating: 4.2,
    category: 'خودرو',
    followers: 2100,
    isVerified: false
  },
  {
    id: '4',
    name: 'پوشاک سنتر',
    logo: 'https://picsum.photos/100/100?random=104',
    rating: 4.9,
    category: 'پوشاک',
    followers: 3200,
    isVerified: true
  },
  {
    id: '5',
    name: 'لوازم خانگی پارس',
    logo: 'https://picsum.photos/100/100?random=105',
    rating: 4.6,
    category: 'خانه',
    followers: 540,
    isVerified: true
  },
  {
    id: '6',
    name: 'گیم شاپ کرج',
    logo: 'https://picsum.photos/100/100?random=106',
    rating: 4.8,
    category: 'الکترونیک',
    followers: 1800,
    isVerified: true
  },
  {
    id: '7',
    name: 'بوتیک مهتاب',
    logo: 'https://picsum.photos/100/100?random=107',
    rating: 4.1,
    category: 'پوشاک',
    followers: 320,
    isVerified: false
  },
  {
    id: '8',
    name: 'املاک بزرگ شهر',
    logo: 'https://picsum.photos/100/100?random=108',
    rating: 4.3,
    category: 'املاک',
    followers: 900,
    isVerified: true
  }
];

const AllShops: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredShops = ALL_SHOPS.filter(shop => 
    shop.name.includes(searchQuery) || shop.category.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-10 transition-colors">
      
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-16 flex items-center gap-3">
        <button onClick={() => navigate('/')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <div className="flex-1">
          <h1 className="font-bold text-slate-800 dark:text-white text-lg">فروشگاه‌های معتبر</h1>
        </div>
      </div>

      <div className="p-4 max-w-2xl mx-auto">
        
        {/* Search Bar */}
        <div className="relative mb-6">
            <input 
              type="text" 
              placeholder="جستجو در نام یا دسته‌بندی فروشگاه..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl pr-11 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue/50 transition-all dark:text-white"
            />
            <Search className="absolute right-4 top-3.5 text-gray-400" size={20} />
        </div>

        {/* Shops List */}
        <div className="space-y-4">
          {filteredShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}

          {filteredShops.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <Store size={48} className="mx-auto mb-4 opacity-20" />
              <p>فروشگاهی یافت نشد</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllShops;