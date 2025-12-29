import React from 'react';
import { Shop } from '../types';
import { Store, Star, ArrowRight, BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ShopCardProps {
  shop: Shop;
}

const ShopCard: React.FC<ShopCardProps> = ({ shop }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/shop/view/${shop.id}`)}
      className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center gap-4 cursor-pointer active:scale-[0.98] transition-all hover:shadow-md group"
    >
      <div className="w-16 h-16 shrink-0 relative">
         <img src={shop.logo} className="w-full h-full rounded-2xl bg-gray-100 dark:bg-slate-700 object-cover border border-gray-50 dark:border-slate-600" alt={shop.name} />
      </div>
      
      <div className="flex-1 min-w-0">
         <div className="flex items-center gap-1 mb-1">
            <h3 className="font-black text-slate-900 dark:text-white text-base truncate">{shop.name}</h3>
            {shop.isVerified && (
               <BadgeCheck size={16} className="text-blue-500 fill-blue-500/10" />
            )}
         </div>
         <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="bg-gray-100 dark:bg-slate-700 px-2 py-0.5 rounded-md">{shop.category}</span>
            <span className="flex items-center gap-1">
               <Store size={12} />
               {shop.followers} دنبال‌کننده
            </span>
         </div>
      </div>

      <div className="flex flex-col items-end gap-1">
         <div className="flex items-center gap-1 bg-yellow-400 text-slate-900 px-2 py-1 rounded-lg text-xs font-bold">
            <Star size={12} className="fill-slate-900" />
            {shop.rating}
         </div>
         <div className="p-2 bg-gray-50 dark:bg-slate-700 rounded-full text-gray-400 dark:text-gray-300 group-hover:bg-apple-blue group-hover:text-white transition-colors">
            <ArrowRight size={16} className="rotate-180" />
         </div>
      </div>
    </div>
  );
};

export default ShopCard;