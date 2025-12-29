import React, { useState } from 'react';
import { Clock, MapPin, BadgeCheck, Zap, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const formatPrice = (price: number) => {
    if (price === 0) return 'توافقی';
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white dark:bg-slate-800 rounded-[10px] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.06)] border border-gray-100 dark:border-slate-700 active:scale-[0.98] transition-all duration-200 cursor-pointer hover:shadow-lg group relative"
    >
      <div className="relative aspect-square bg-gray-100 dark:bg-slate-800 overflow-hidden">
        
        {/* Skeleton / Loading State */}
        <div className={`absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-slate-800 ${!imageLoaded ? 'animate-pulse' : 'hidden'}`}>
           <ImageIcon size={24} className="text-gray-300 dark:text-slate-600 opacity-50" />
        </div>
        
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className={`w-full h-full object-cover transition-all duration-700 ease-in-out ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setHasError(true)}
          loading="lazy"
        />

        {/* Badges - Clean Apple Style (White Glassmorphism) */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 items-end z-10">
          {product.isUrgent && (
            <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md pl-2 pr-1.5 py-1 rounded-lg shadow-sm flex items-center gap-1 border border-black/5 dark:border-white/10">
              <Zap size={11} className="text-red-500 fill-red-500" />
              <span className="text-[10px] font-bold text-slate-800 dark:text-white">فوری</span>
            </div>
          )}
          {product.isVerified && (
            <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md pl-2 pr-1.5 py-1 rounded-lg shadow-sm flex items-center gap-1 border border-black/5 dark:border-white/10">
              <BadgeCheck size={11} className="text-blue-500 fill-blue-500/10" />
              <span className="text-[10px] font-bold text-slate-800 dark:text-white">تایید شده</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-3 flex flex-col h-[100px] justify-between">
        <div>
          <h3 className="font-medium text-slate-800 dark:text-white text-sm line-clamp-2 leading-6 mb-1 group-hover:text-apple-blue transition-colors">
            {product.title}
          </h3>
        </div>
        
        <div>
          <div className="text-slate-900 dark:text-white font-black text-sm mb-2">
            {formatPrice(product.price)}
          </div>
          <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500 font-medium">
            <div className="flex items-center gap-1">
               <MapPin size={10} />
               <span className="truncate max-w-[80px]">{product.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={10} />
              <span>{product.timeAgo}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;