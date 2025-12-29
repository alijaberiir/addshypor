import React, { useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, MapPin, X, Car, Home as HomeIcon, Smartphone, Armchair, Watch, Briefcase, Zap, Sparkles, Send, Loader2, Check, LayoutGrid, ChevronLeft, ChevronDown, Store, Star, BadgeCheck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Category, Product, Shop } from '../types';
import { aiSearchAssistant } from '../services/geminiService';
import { useToast } from '../contexts/ToastContext';
import { useNavigate } from 'react-router-dom';

// Custom Hook for Auto Scrolling
const useAutoScroll = (ref: React.RefObject<HTMLDivElement>, interval = 3000) => {
  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let timer: ReturnType<typeof setInterval>;
    
    const startScroll = () => {
      clearInterval(timer); // Clear existing to avoid duplicates
      timer = setInterval(() => {
        // Find scroll amount based on first child width + gap
        const firstCard = container.firstElementChild as HTMLElement;
        const gap = 12; // gap-3 is 0.75rem = 12px
        const scrollAmount = firstCard ? firstCard.offsetWidth + gap : 200;

        const maxScroll = container.scrollWidth - container.clientWidth;
        
        // Tolerance for floating point calculation
        if (container.scrollLeft >= maxScroll - 10) {
           // Reset to start
           container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
           container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }, interval);
    };

    const stopScroll = () => clearInterval(timer);

    // Start initially
    startScroll();

    // Pause on interaction
    container.addEventListener('mouseenter', stopScroll);
    container.addEventListener('touchstart', stopScroll, { passive: true });
    
    // Resume on leave/touchend with a small delay to allow manual swipe to finish
    const resumeScroll = () => {
        stopScroll();
        setTimeout(startScroll, 2000); 
    };

    container.addEventListener('mouseleave', startScroll);
    container.addEventListener('touchend', resumeScroll);

    return () => {
      clearInterval(timer);
      container.removeEventListener('mouseenter', stopScroll);
      container.removeEventListener('touchstart', stopScroll);
      container.removeEventListener('mouseleave', startScroll);
      container.removeEventListener('touchend', resumeScroll);
    };
  }, [ref, interval]);
};

// Mock Data
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'آیفون ۱۳ پرومکس ۲۵۶ گیگابایت سلامت باتری ۹۸٪',
    price: 65000000,
    location: 'عظیمیه',
    timeAgo: 'لحظاتی پیش',
    imageUrl: 'https://picsum.photos/400/400?random=1',
    category: Category.ELECTRONICS,
    isUrgent: true,
    isVerified: true
  },
  {
    id: '2',
    title: 'پژو ۲۰۶ تیپ ۲ مدل ۱۴۰۰ سفید بی رنگ',
    price: 480000000,
    location: 'گوهردشت',
    timeAgo: '۱۰ دقیقه پیش',
    imageUrl: 'https://picsum.photos/400/400?random=2',
    category: Category.VEHICLES,
    isUrgent: false,
    isVerified: true
  },
  {
    id: '3',
    title: 'آپارتمان ۱۰۰ متری دو خوابه فول امکانات',
    price: 3200000000,
    location: 'جهانشهر',
    timeAgo: '۱ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=3',
    category: Category.REAL_ESTATE,
    isUrgent: true
  },
  {
    id: '4',
    title: 'مبل راحتی ۷ نفره ترک',
    price: 15000000,
    location: 'مهرشهر',
    timeAgo: '۲ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=4',
    category: Category.HOME,
    isUrgent: false
  },
  {
    id: '5',
    title: 'دوچرخه کوهستان حرفه‌ای سایز ۲۶',
    price: 8500000,
    location: 'باغستان',
    timeAgo: '۳ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=5',
    category: Category.PERSONAL,
    isUrgent: false
  },
  {
    id: '6',
    title: 'استخدام برنامه نویس فرانت اند React',
    price: 0,
    location: 'چهارراه طالقانی',
    timeAgo: '۵ ساعت پیش',
    imageUrl: 'https://picsum.photos/400/400?random=6',
    category: Category.JOBS,
    isUrgent: true,
    isVerified: true
  },
];

const MOCK_SHOPS: Shop[] = [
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
  }
];

const SUGGESTIONS = ['آیفون', 'پراید', 'مبل', 'دوچرخه', 'استخدام', 'آپارتمان'];
const LOCATIONS = ['همه کرج', 'عظیمیه', 'گوهردشت', 'جهانشهر', 'مهرشهر', 'باغستان', 'گلشهر', 'طالقانی', 'فردیس', 'محمدشهر'];

const CATEGORY_ICONS: Record<string, any> = {
  [Category.ALL]: Zap,
  [Category.VEHICLES]: Car,
  [Category.REAL_ESTATE]: HomeIcon,
  [Category.ELECTRONICS]: Smartphone,
  [Category.HOME]: Armchair,
  [Category.PERSONAL]: Watch,
  [Category.JOBS]: Briefcase,
};

const SUB_CATEGORIES: Record<string, string[]> = {
  [Category.VEHICLES]: ['سواری', 'موتورسیکلت', 'قطعات و لوازم', 'سنگین'],
  [Category.REAL_ESTATE]: ['فروش مسکونی', 'اجاره مسکونی', 'فروش اداری', 'اجاره اداری', 'زمین و باغ'],
  [Category.ELECTRONICS]: ['موبایل', 'تبلت', 'لپ‌تاپ', 'کنسول بازی', 'صوتی و تصویری'],
  [Category.HOME]: ['مبلمان', 'وسایل آشپزخانه', 'تزئینی', 'فرش'],
  [Category.PERSONAL]: ['کیف و کفش', 'لباس', 'ساعت', 'آرایشی'],
  [Category.JOBS]: ['اداری', 'فنی', 'آموزشی', 'خدماتی'],
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<Category | string>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [location, setLocation] = useState('کرج');
  
  // Refs for Auto Scroll
  const shopsRef = useRef<HTMLDivElement>(null);
  const adsRef = useRef<HTMLDivElement>(null);

  // Apply Auto Scroll Hook
  useAutoScroll(shopsRef, 3500);
  useAutoScroll(adsRef, 4000);

  // Modals State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isCategorySidebarOpen, setIsCategorySidebarOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  
  // Filters
  const [onlyUrgent, setOnlyUrgent] = useState(false);
  const [onlyPhoto, setOnlyPhoto] = useState(false);
  const [onlyVerified, setOnlyVerified] = useState(false);
  
  // AI State
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  const { showToast } = useToast();

  // Derived state for filtering
  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === Category.ALL || p.category === selectedCategory;
    const matchesSearch = p.title.includes(searchQuery);
    const matchesUrgent = onlyUrgent ? p.isUrgent : true;
    const matchesVerified = onlyVerified ? p.isVerified : true;
    return matchesCategory && matchesSearch && matchesUrgent && matchesVerified;
  });

  const featuredProducts = MOCK_PRODUCTS.filter(p => p.isUrgent);

  // Categories for Grid (First 7 items)
  const allCategories = Object.values(Category);
  const gridCategories = allCategories.slice(0, 7);

  const handleAiSearch = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    const result = await aiSearchAssistant(aiInput);
    setIsAiLoading(false);
    
    if (result) {
      if (result.query) setSearchQuery(result.query);
      if (result.category) setSelectedCategory(result.category);
      if (result.isUrgent) setOnlyUrgent(true);
      
      setIsAiOpen(false);
      setAiInput('');
      showToast('جستجو بر اساس درخواست شما انجام شد', 'success');
    } else {
      showToast('متاسفانه متوجه منظور شما نشدم', 'error');
    }
  };

  return (
    <div className="pb-24 pt-20 px-4 min-h-screen relative bg-white dark:bg-slate-950">
      
      {/* --- Sticky Header (No Title, Just Search Row) --- */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-colors">
        <div className="max-w-md md:max-w-3xl lg:max-w-5xl mx-auto p-3 flex items-center gap-3">
          
          {/* Filter Button (Right) */}
          <button 
             onClick={() => setIsFilterOpen(true)}
             className="w-10 h-10 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-200 shadow-sm active:scale-95 transition-transform shrink-0"
          >
             <SlidersHorizontal size={20} />
          </button>

          {/* Search Input (Middle) */}
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="جستجو در آگهی‌ها یا فروشگاه‌ها..." 
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-apple-blue/50 rounded-xl pr-10 pl-4 text-sm focus:outline-none focus:ring-0 transition-all placeholder-gray-400 text-slate-800 dark:text-white"
            />
            <Search className="absolute right-3 top-3 text-gray-400" size={18} />
            
            {/* Live Suggestions */}
            {showSuggestions && (
                <div className="absolute top-12 left-0 right-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden z-50">
                  {SUGGESTIONS.filter(s => s.includes(searchQuery)).map(s => (
                    <div 
                      key={s} 
                      onClick={() => setSearchQuery(s)}
                      className="px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer border-b border-gray-50 dark:border-slate-700 last:border-0 flex items-center gap-2"
                    >
                      <Search size={14} className="text-gray-400" />
                      {s}
                    </div>
                  ))}
                </div>
              )}
          </div>

          {/* Location Button (Left) */}
          <button 
            onClick={() => setIsLocationOpen(true)}
            className="h-10 px-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-sm active:scale-95 transition-transform shrink-0"
          >
            <MapPin size={16} className="text-apple-blue" />
            <span className="max-w-[50px] truncate">{location}</span>
          </button>

        </div>
      </div>

      <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto">
        {/* --- Categories Grid (In Body) --- */}
        <div className="mb-8 mt-2">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {gridCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat] || Zap;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className={`w-full aspect-square rounded-[20px] flex items-center justify-center transition-all group-active:scale-95 border ${
                    isSelected 
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-md' 
                      : 'bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 border-gray-100 dark:border-slate-700'
                  }`}>
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className={`text-[10px] font-bold text-center truncate w-full ${isSelected ? 'text-slate-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                    {cat.replace('وسایل ', '').replace('و آشپزخانه', '')}
                  </span>
                </button>
              )
            })}
            
            {/* View All Button */}
            <button
              onClick={() => setIsCategorySidebarOpen(true)}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-full aspect-square bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-[20px] flex items-center justify-center text-apple-blue group-active:scale-95 transition-all">
                 <LayoutGrid size={24} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">مشاهده همه</span>
            </button>
          </div>
        </div>

        {/* --- Featured Shops (Horizontal Scroll / Slider) --- */}
        <div className="mb-8">
           <div className="flex items-center justify-between mb-3 px-1">
             <h2 className="font-black text-slate-800 dark:text-white text-sm flex items-center gap-1">
               <Store size={18} className="text-indigo-500" />
               فروشگاه‌های برتر
             </h2>
             <button 
                onClick={() => navigate('/shops')}
                className="text-[10px] text-gray-400 font-bold hover:text-apple-blue transition-colors"
             >
                مشاهده همه
             </button>
           </div>
           
           <div 
             ref={shopsRef}
             className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 snap-x snap-mandatory scroll-smooth"
           >
              {MOCK_SHOPS.map(shop => (
                 <div 
                   key={shop.id}
                   onClick={() => navigate(`/shop/view/${shop.id}`)}
                   className="min-w-[220px] bg-white dark:bg-slate-800 p-3 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center gap-3 cursor-pointer active:scale-95 transition-transform snap-center shrink-0"
                 >
                    <img src={shop.logo} className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-slate-700 object-cover shrink-0" alt={shop.name} />
                    <div className="flex-1 min-w-0">
                       <h3 className="font-bold text-slate-800 dark:text-white text-sm truncate flex items-center gap-1">
                         {shop.name}
                         {shop.isVerified && <BadgeCheck size={14} className="text-blue-500 fill-blue-500/10" />}
                       </h3>
                       <p className="text-[10px] text-gray-400 mb-1">{shop.category}</p>
                       <div className="flex items-center gap-1 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                          <Star size={10} className="text-yellow-400 fill-yellow-400" />
                          {shop.rating}
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* --- Featured Ads (Horizontal Scroll / Slider) --- */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="font-black text-slate-800 dark:text-white text-sm flex items-center gap-1">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              آگهی‌های ویژه
            </h2>
            <span className="text-[10px] text-apple-blue font-bold">مشاهده همه</span>
          </div>
          <div 
            ref={adsRef}
            className="flex gap-3 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 snap-x snap-mandatory scroll-smooth"
          >
            {featuredProducts.map(p => (
              <div key={p.id} className="w-[160px] md:w-[190px] snap-center shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>

        {/* --- Grid Content --- */}
        <h2 className="font-black text-slate-800 dark:text-white text-sm mb-3 px-1">جدیدترین‌ها</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p>موردی یافت نشد</p>
          </div>
        )}
      </div>

      {/* --- AI Floating Action Button (Bottom Left) --- */}
      <button 
        onClick={() => setIsAiOpen(true)}
        className="fixed bottom-24 left-4 z-40 w-14 h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full flex items-center justify-center shadow-2xl shadow-slate-900/30 dark:shadow-white/20 active:scale-90 transition-transform animate-[bounceIn_0.5s_ease-out]"
      >
        <Sparkles size={24} />
      </button>

      {/* --- Location Modal --- */}
      {isLocationOpen && (
        <>
           <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setIsLocationOpen(false)} />
           <div className="fixed bottom-0 left-0 right-0 top-20 md:top-1/4 md:left-1/4 md:right-1/4 bg-white dark:bg-slate-900 rounded-t-3xl md:rounded-3xl z-[60] p-6 h-[70vh] md:h-auto flex flex-col shadow-2xl animate-[slideUp_0.3s_ease-out]">
             <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-lg text-slate-800 dark:text-white">انتخاب شهر و محله</h3>
               <button onClick={() => setIsLocationOpen(false)} className="p-2 bg-gray-100 dark:bg-slate-800 rounded-full">
                 <X size={20} className="text-gray-500 dark:text-gray-400" />
               </button>
             </div>
             
             <div className="relative mb-4">
                <input 
                  type="text" 
                  placeholder="جستجو در محله‌های کرج..."
                  className="w-full bg-gray-50 dark:bg-slate-800 h-12 rounded-xl px-4 pr-11 text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue/50 dark:text-white"
                />
                <Search className="absolute right-4 top-3.5 text-gray-400" size={18} />
             </div>

             <div className="flex-1 overflow-y-auto space-y-1">
               {LOCATIONS.map((loc) => (
                 <div 
                    key={loc}
                    onClick={() => {
                      setLocation(loc);
                      setIsLocationOpen(false);
                    }}
                    className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer transition-colors"
                 >
                   <div className="flex items-center gap-3">
                     <MapPin size={18} className="text-gray-400" />
                     <span className={`text-sm ${location === loc ? 'font-bold text-apple-blue' : 'text-slate-700 dark:text-slate-200'}`}>
                       {loc}
                     </span>
                   </div>
                   {location === loc && <Check size={18} className="text-apple-blue" />}
                 </div>
               ))}
             </div>
           </div>
        </>
      )}

      {/* --- Category Sidebar (Drawer) --- */}
      {isCategorySidebarOpen && (
        <>
           <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setIsCategorySidebarOpen(false)} />
           <div className="fixed inset-y-0 right-0 w-[80%] max-w-sm bg-white dark:bg-slate-900 z-[60] p-6 shadow-2xl animate-[slideInFromRight_0.3s_ease-out] overflow-y-auto">
             <div className="flex justify-between items-center mb-8">
               <h3 className="font-bold text-xl text-slate-800 dark:text-white">دسته‌بندی‌ها</h3>
               <button onClick={() => setIsCategorySidebarOpen(false)} className="p-2 bg-gray-100 dark:bg-slate-800 rounded-full">
                 <X size={20} className="text-gray-500 dark:text-gray-400" />
               </button>
             </div>

             <div className="space-y-2">
               {allCategories.map((cat) => {
                 const Icon = CATEGORY_ICONS[cat] || Zap;
                 const isSelected = selectedCategory === cat;
                 const hasSubs = SUB_CATEGORIES[cat]?.length > 0;
                 const isExpanded = expandedCategory === cat;

                 return (
                   <div key={cat} className="mb-2">
                     <button
                        onClick={() => {
                          if (hasSubs) {
                            setExpandedCategory(isExpanded ? null : cat);
                          } else {
                            setSelectedCategory(cat);
                            setIsCategorySidebarOpen(false);
                          }
                        }}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                          isSelected && !hasSubs
                            ? 'bg-apple-blue text-white shadow-lg shadow-blue-500/30' 
                            : 'bg-gray-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700'
                        }`}
                     >
                       <Icon size={24} />
                       <span className="font-bold text-sm flex-1 text-right">{cat}</span>
                       {hasSubs && (
                         isExpanded ? <ChevronDown size={18} /> : <ChevronLeft size={18} className="text-gray-400" />
                       )}
                       {!hasSubs && isSelected && <Check size={18} />}
                     </button>
                     
                     {/* Subcategories Accordion */}
                     <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                        <div className="bg-gray-50 dark:bg-slate-800/50 rounded-2xl p-2 mr-4 space-y-1 border-r-2 border-gray-200 dark:border-slate-700">
                          {SUB_CATEGORIES[cat]?.map((sub) => (
                            <button
                              key={sub}
                              onClick={() => {
                                setSelectedCategory(cat);
                                setSearchQuery(sub); // Simulate sub-category filter by search
                                setIsCategorySidebarOpen(false);
                              }}
                              className="w-full text-right p-3 rounded-xl text-sm text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-slate-500" />
                              {sub}
                            </button>
                          ))}
                        </div>
                     </div>
                   </div>
                 )
               })}
             </div>
           </div>
        </>
      )}

      {/* --- Advanced Filter Sidebar --- */}
      {isFilterOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setIsFilterOpen(false)} />
          <div className="fixed bottom-0 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[400px] left-0 right-0 bg-white dark:bg-slate-900 rounded-t-3xl md:rounded-3xl z-[60] p-6 shadow-2xl animate-[slideUp_0.3s_ease-out] md:animate-[scaleIn_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">فیلترهای پیشرفته</h3>
              <button onClick={() => setIsFilterOpen(false)} className="p-2 bg-gray-100 dark:bg-slate-800 rounded-full">
                <X size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            
            <div className="space-y-6 mb-8">
               {/* Toggle Urgent */}
               <div className="flex items-center justify-between">
                 <span className="font-medium text-slate-700 dark:text-slate-300">فقط فوری‌ها</span>
                 <div onClick={() => setOnlyUrgent(!onlyUrgent)} className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer ${onlyUrgent ? 'bg-green-500' : 'bg-gray-200 dark:bg-slate-700'}`}>
                    <div className={`w-6 h-6 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${onlyUrgent ? 'left-[calc(100%-26px)]' : 'left-0.5'}`} />
                 </div>
               </div>

               {/* Toggle Verified */}
               <div className="flex items-center justify-between">
                 <span className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    فقط تایید شده‌ها
                    <span className="bg-blue-100 text-blue-600 p-0.5 rounded-full"><Check size={10} /></span>
                 </span>
                 <div onClick={() => setOnlyVerified(!onlyVerified)} className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer ${onlyVerified ? 'bg-blue-500' : 'bg-gray-200 dark:bg-slate-700'}`}>
                    <div className={`w-6 h-6 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${onlyVerified ? 'left-[calc(100%-26px)]' : 'left-0.5'}`} />
                 </div>
               </div>
               
               {/* Toggle Photo */}
               <div className="flex items-center justify-between">
                 <span className="font-medium text-slate-700 dark:text-slate-300">فقط عکس‌دار</span>
                 <div onClick={() => setOnlyPhoto(!onlyPhoto)} className={`w-12 h-7 rounded-full relative transition-colors cursor-pointer ${onlyPhoto ? 'bg-green-500' : 'bg-gray-200 dark:bg-slate-700'}`}>
                    <div className={`w-6 h-6 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${onlyPhoto ? 'left-[calc(100%-26px)]' : 'left-0.5'}`} />
                 </div>
               </div>
            </div>

            <button 
              onClick={() => setIsFilterOpen(false)}
              className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold shadow-lg shadow-slate-900/20 active:scale-95 transition-transform"
            >
              اعمال فیلترها
            </button>
          </div>
        </>
      )}

      {/* --- AI Search Assistant Modal --- */}
      {isAiOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]" onClick={() => setIsAiOpen(false)} />
          <div className="fixed bottom-0 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[500px] left-0 right-0 bg-white dark:bg-slate-900 rounded-t-3xl md:rounded-3xl z-[70] p-6 shadow-2xl animate-[slideUp_0.3s_ease-out] md:animate-[scaleIn_0.3s_ease-out]">
            <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                 <Sparkles size={20} />
               </div>
               <div>
                 <h3 className="font-bold text-lg text-slate-800 dark:text-white">دستیار هوشمند</h3>
                 <p className="text-xs text-gray-400">هر چه می‌خواهید به زبان ساده بنویسید</p>
               </div>
               <button onClick={() => setIsAiOpen(false)} className="mr-auto p-2 bg-gray-100 dark:bg-slate-800 rounded-full">
                <X size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-4 border border-gray-100 dark:border-slate-700 mb-4">
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="مثلا: یه گوشی آیفون تمیز می‌خوام تا ۵۰ میلیون تومان..."
                className="w-full bg-transparent border-none outline-none text-slate-700 dark:text-white text-sm resize-none h-24 placeholder-gray-400"
              />
            </div>

            <button 
              onClick={handleAiSearch}
              disabled={isAiLoading || !aiInput.trim()}
              className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold shadow-lg shadow-slate-900/20 active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-70 disabled:active:scale-100"
            >
              {isAiLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
              {isAiLoading ? 'در حال پردازش...' : 'یافتن هوشمند'}
            </button>
          </div>
        </>
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { transform: translate(-50%, -50%) scale(0.9); opacity: 0; }
          to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        @keyframes slideInFromRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Home;