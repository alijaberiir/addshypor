import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { Product, Category } from '../../types';

const MOCK_FAVS: Product[] = [
  {
    id: '2',
    title: 'پژو ۲۰۶ تیپ ۲ مدل ۱۴۰۰ سفید بی رنگ',
    price: 480000000,
    location: 'کرج، گوهردشت',
    timeAgo: '۱۰ دقیقه پیش',
    imageUrl: 'https://picsum.photos/400/400?random=2',
    category: Category.VEHICLES,
  },
  {
    id: '5',
    title: 'دوچرخه کوهستان حرفه‌ای سایز ۲۶',
    price: 8500000,
    location: 'کرج، باغستان',
    timeAgo: '۳ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=5',
    category: Category.PERSONAL,
  },
];

const Favorites: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-apple-bg">
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-apple-divider px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate('/profile')} className="p-2 -mr-2 text-slate-600 active:scale-95 transition-transform">
          <ArrowRight size={24} />
        </button>
        <span className="font-bold text-slate-800">نشان‌سده‌ها</span>
      </div>

      <div className="p-4 grid grid-cols-2 gap-3">
        {MOCK_FAVS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
       {MOCK_FAVS.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Heart size={48} className="mb-4 opacity-20" />
            <p>لیست علاقه‌مندی‌ها خالی است</p>
          </div>
        )}
    </div>
  );
};

export default Favorites;