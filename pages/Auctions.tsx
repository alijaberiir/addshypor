import React, { useState, useEffect, useRef } from 'react';
import { Gavel, Clock, ArrowRight, User, TrendingUp, X, Check, AlertTriangle, Trophy, Plus, Image as ImageIcon, Calendar, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';
import { Category } from '../types';
import { CurrencyInput, StandardInput, SelectBox } from '../components/ui/FormElements';

interface AuctionItem {
  id: string;
  title: string;
  basePrice: number;
  currentBid: number;
  bidCount: number;
  endTime: number; // Timestamp
  image: string;
  topBidder?: string;
  category: string;
}

const AUCTION_CATEGORIES = ['همه', 'الکترونیک', 'وسایل نقلیه', 'خانه و آشپزخانه', 'مد و پوشاک', 'کلکسیونی'];

// Mock Data
const INITIAL_AUCTIONS: AuctionItem[] = [
  {
    id: '1',
    title: 'کنسول PS5 دیجیتال - در حد نو',
    basePrice: 15000000,
    currentBid: 16500000,
    bidCount: 12,
    endTime: Date.now() + 3600000 * 2, // 2 hours left
    image: 'https://picsum.photos/400/400?random=10',
    topBidder: 'Ali_Reza',
    category: 'الکترونیک'
  },
  {
    id: '2',
    title: 'ساعت هوشمند اپل واچ سری 8',
    basePrice: 10000000,
    currentBid: 10200000,
    bidCount: 3,
    endTime: Date.now() + 1800000, // 30 mins left
    image: 'https://picsum.photos/400/400?random=11',
    topBidder: 'Sara.M',
    category: 'الکترونیک'
  },
  {
    id: '3',
    title: 'لپ‌تاپ مک‌بوک پرو M1',
    basePrice: 40000000,
    currentBid: 40000000,
    bidCount: 0,
    endTime: Date.now() + 86400000, // 1 day left
    image: 'https://picsum.photos/400/400?random=12',
    category: 'الکترونیک'
  },
  {
    id: '4',
    title: 'انگشتر عقیق قدیمی',
    basePrice: 2000000,
    currentBid: 2500000,
    bidCount: 5,
    endTime: Date.now() + 43200000, 
    image: 'https://picsum.photos/400/400?random=15',
    topBidder: 'Hamed_K',
    category: 'کلکسیونی'
  }
];

const Countdown: React.FC<{ targetDate: number }> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(targetDate - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(targetDate - Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (timeLeft <= 0) return <span className="text-red-500 font-bold">پایان یافته</span>;

  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <div className="flex items-center gap-1 font-mono dir-ltr text-xs md:text-sm bg-slate-900 text-white px-2 py-1 rounded-lg">
      <span>{hours.toString().padStart(2, '0')}</span>:
      <span>{minutes.toString().padStart(2, '0')}</span>:
      <span>{seconds.toString().padStart(2, '0')}</span>
    </div>
  );
};

const Auctions: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  // Data State
  const [auctions, setAuctions] = useState<AuctionItem[]>(INITIAL_AUCTIONS);
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [participatedIds, setParticipatedIds] = useState<Set<string>>(new Set());

  // Modals
  const [selectedAuction, setSelectedAuction] = useState<AuctionItem | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  
  // Forms
  const [bidAmount, setBidAmount] = useState('');
  const [newAuction, setNewAuction] = useState({
    title: '',
    basePrice: '',
    duration: '24', // hours
    category: 'الکترونیک',
    image: null as string | null
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter Logic
  const filteredAuctions = auctions.filter(item => 
    selectedCategory === 'همه' || item.category === selectedCategory
  );

  // SIMULATION: Simulate other users outbidding
  useEffect(() => {
    const interval = setInterval(() => {
      setAuctions(currentAuctions => {
        const myWinningAuctions = currentAuctions.filter(a => a.topBidder === 'شما');
        
        if (myWinningAuctions.length > 0 && Math.random() > 0.7) {
          const victimItem = myWinningAuctions[Math.floor(Math.random() * myWinningAuctions.length)];
          const newBid = victimItem.currentBid + 250000;
          const rivalName = 'کاربر_' + Math.floor(Math.random() * 900 + 100);

          showToast(`هشدار: قیمت پیشنهادی شما برای "${victimItem.title}" رد شد!`, 'error');
          if (navigator.vibrate) navigator.vibrate([100, 50, 100]);

          return currentAuctions.map(a => a.id === victimItem.id ? {
            ...a,
            currentBid: newBid,
            bidCount: a.bidCount + 1,
            topBidder: rivalName
          } : a);
        }
        return currentAuctions;
      });
    }, 5000); 
    return () => clearInterval(interval);
  }, [showToast]);

  // Handlers
  const handlePlaceBid = () => {
    if (!selectedAuction || !bidAmount) return;
    const amount = parseInt(bidAmount); // bidAmount is already clean string from CurrencyInput
    if (isNaN(amount) || amount <= selectedAuction.currentBid) {
      showToast('مبلغ پیشنهادی باید بیشتر از آخرین قیمت باشد.', 'error');
      return;
    }

    setAuctions(auctions.map(item => item.id === selectedAuction.id ? {
      ...item,
      currentBid: amount,
      bidCount: item.bidCount + 1,
      topBidder: 'شما'
    } : item));

    setParticipatedIds(prev => new Set(prev).add(selectedAuction.id));
    showToast('پیشنهاد شما با موفقیت ثبت شد!', 'success');
    setSelectedAuction(null);
    setBidAmount('');
  };

  const handlePostAuction = () => {
    if (!newAuction.title || !newAuction.basePrice || !newAuction.image) {
      showToast('لطفا عنوان، قیمت پایه و تصویر را وارد کنید.', 'error');
      return;
    }

    const newItem: AuctionItem = {
      id: Date.now().toString(),
      title: newAuction.title,
      basePrice: parseInt(newAuction.basePrice),
      currentBid: parseInt(newAuction.basePrice),
      bidCount: 0,
      endTime: Date.now() + (parseInt(newAuction.duration) * 3600000),
      image: newAuction.image,
      category: newAuction.category
    };

    setAuctions([newItem, ...auctions]);
    showToast('مزایده شما با موفقیت ایجاد شد!', 'success');
    setIsPostModalOpen(false);
    setNewAuction({ title: '', basePrice: '', duration: '24', category: 'الکترونیک', image: null });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewAuction({ ...newAuction, image: URL.createObjectURL(e.target.files[0]) });
    }
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24 transition-colors">
      
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
           <button onClick={() => navigate('/')} className="p-2 -mr-2 text-slate-600 dark:text-slate-200">
             <ArrowRight size={24} />
           </button>
           <h1 className="font-black text-slate-900 dark:text-white text-lg flex items-center gap-2">
             <Gavel className="text-apple-blue" />
             حراجی آنلاین
           </h1>
        </div>
        <div className="bg-red-500 text-white text-[10px] px-2 py-1 rounded-full font-bold animate-pulse">
           LIVE
        </div>
      </div>

      <div className="p-4 space-y-5 max-w-6xl mx-auto">
        
        {/* Post Auction CTA Section */}
        <div 
          onClick={() => setIsPostModalOpen(true)}
          className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-4 flex items-center justify-between cursor-pointer shadow-lg shadow-slate-900/10 active:scale-[0.99] transition-transform group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white group-hover:bg-white/20 transition-colors">
               <Plus size={24} />
            </div>
            <div>
               <h3 className="font-bold text-white text-base">برگزاری مزایده</h3>
               <p className="text-xs text-slate-300">کالای خود را به بالاترین قیمت بفروشید</p>
            </div>
          </div>
          <div className="bg-white text-slate-900 px-4 py-2 rounded-xl text-xs font-bold">
            شروع کنید
          </div>
        </div>

        {/* Categories Strip */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {AUCTION_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                selectedCategory === cat 
                  ? 'bg-apple-blue text-white border-apple-blue shadow-md shadow-blue-500/20' 
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-gray-100 dark:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAuctions.map(item => {
          const isWinning = item.topBidder === 'شما';
          const isParticipating = participatedIds.has(item.id);
          const isOutbid = isParticipating && !isWinning;

          return (
            <div key={item.id} className={`bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border transition-all duration-300 flex flex-col justify-between ${
              isWinning 
                ? 'border-green-500 ring-1 ring-green-500 shadow-green-500/10' 
                : isOutbid 
                  ? 'border-red-500 ring-1 ring-red-500 shadow-red-500/10'
                  : 'border-gray-100 dark:border-slate-700'
            }`}>
               {/* Status Badge */}
               {isWinning && (
                 <div className="mb-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-3 py-1.5 rounded-xl inline-flex items-center gap-1 w-full">
                   <Trophy size={14} />
                   شما برنده فعلی هستید
                 </div>
               )}
               {isOutbid && (
                 <div className="mb-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-bold px-3 py-1.5 rounded-xl inline-flex items-center gap-1 w-full animate-pulse">
                   <AlertTriangle size={14} />
                   هشدار: عقب افتادید!
                 </div>
               )}

               <div className="flex gap-4 mb-4">
                  <div className="w-24 h-24 rounded-2xl bg-gray-50 dark:bg-slate-700 overflow-hidden shrink-0 relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute top-1 right-1 bg-black/50 backdrop-blur-sm text-white text-[8px] px-1.5 py-0.5 rounded-md">
                      {item.category}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                     <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-2 leading-6 mb-2">{item.title}</h3>
                     </div>
                     <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
                        <Clock size={12} />
                        زمان باقی‌مانده:
                        <Countdown targetDate={item.endTime} />
                     </div>
                     {item.topBidder && (
                        <div className={`flex items-center gap-1 text-[10px] w-fit px-2 py-0.5 rounded-md ${
                          isWinning 
                            ? 'text-green-600 bg-green-50 dark:bg-green-900/20 font-bold' 
                            : 'text-gray-500 bg-gray-100 dark:bg-slate-700'
                        }`}>
                          <User size={10} />
                          بالاترین: {item.topBidder}
                        </div>
                     )}
                  </div>
               </div>

               <div className="bg-gray-50 dark:bg-slate-700/50 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                     <p className="text-xs text-gray-400 mb-1">آخرین پیشنهاد</p>
                     <div className={`font-black text-lg md:text-xl flex items-center gap-1 ${
                       isOutbid ? 'text-red-500' : 'text-slate-900 dark:text-white'
                     }`}>
                        {new Intl.NumberFormat('fa-IR').format(item.currentBid)}
                        <span className="text-xs font-normal text-gray-500">تومان</span>
                     </div>
                     <p className="text-[10px] text-gray-400 mt-1">{item.bidCount} پیشنهاد ثبت شده</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedAuction(item);
                      setBidAmount('');
                    }}
                    className={`text-white px-4 py-3 rounded-xl font-bold text-xs md:text-sm shadow-lg active:scale-95 transition-transform flex items-center gap-2 ${
                      isWinning 
                        ? 'bg-green-500 shadow-green-500/20' 
                        : isOutbid 
                          ? 'bg-red-500 shadow-red-500/30'
                          : 'bg-slate-900 dark:bg-apple-blue shadow-slate-900/20'
                    }`}
                  >
                    <TrendingUp size={16} />
                    {isWinning ? 'افزایش' : isOutbid ? 'جبران' : 'پیشنهاد'}
                  </button>
               </div>
            </div>
          );
        })}
        </div>

        {filteredAuctions.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <Filter size={48} className="mx-auto mb-3 opacity-20" />
            <p>موردی در این دسته‌بندی یافت نشد</p>
          </div>
        )}
      </div>

      {/* Bid Modal */}
      {selectedAuction && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setSelectedAuction(null)} />
          <div className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[450px] md:h-auto md:bottom-auto md:rounded-3xl bg-white dark:bg-slate-800 rounded-t-3xl z-[60] p-6 shadow-2xl animate-[slideUp_0.3s_ease-out] md:animate-[scaleIn_0.3s_ease-out]">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">ثبت پیشنهاد قیمت</h3>
                <button onClick={() => setSelectedAuction(null)} className="p-2 bg-gray-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
                  <X size={20} />
                </button>
             </div>

             <div className="flex items-center gap-4 mb-6">
                <img src={selectedAuction.image} className="w-16 h-16 rounded-xl object-cover border border-gray-100 dark:border-slate-700" />
                <div>
                   <p className="font-bold text-sm text-slate-800 dark:text-white line-clamp-1">{selectedAuction.title}</p>
                   <p className="text-xs text-gray-500 mt-1">
                      قیمت فعلی: <span className="font-bold text-slate-900 dark:text-white">{new Intl.NumberFormat('fa-IR').format(selectedAuction.currentBid)}</span> تومان
                   </p>
                </div>
             </div>

             <div className="mb-6">
                <CurrencyInput
                  label="مبلغ پیشنهادی شما"
                  value={bidAmount}
                  onChange={setBidAmount}
                  placeholder={`حداقل ${new Intl.NumberFormat('fa-IR').format(selectedAuction.currentBid + 100000)}`}
                  autoFocus
                />
             </div>

             <button 
               onClick={handlePlaceBid}
               className="w-full py-4 bg-apple-blue text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
             >
               <Check size={20} />
               ثبت پیشنهاد
             </button>
          </div>
        </>
      )}

      {/* Post Auction Modal */}
      {isPostModalOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]" onClick={() => setIsPostModalOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[500px] md:h-auto md:max-h-[90vh] md:rounded-3xl bg-white dark:bg-slate-800 rounded-t-3xl z-[60] p-6 shadow-2xl overflow-y-auto animate-[slideUp_0.3s_ease-out] md:animate-[scaleIn_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                  <TrendingUp className="text-apple-blue" size={24} />
                  ثبت مزایده جدید
                </h3>
                <button onClick={() => setIsPostModalOpen(false)} className="p-2 bg-gray-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300">
                  <X size={20} />
                </button>
            </div>

            <div className="space-y-4">
              {/* Image Upload */}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-40 bg-gray-50 dark:bg-slate-700 rounded-2xl border-2 border-dashed border-gray-300 dark:border-slate-600 flex flex-col items-center justify-center cursor-pointer hover:border-apple-blue transition-colors relative overflow-hidden"
              >
                {newAuction.image ? (
                  <img src={newAuction.image} className="w-full h-full object-cover" />
                ) : (
                  <>
                    <ImageIcon size={32} className="text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500">انتخاب تصویر کالا</span>
                  </>
                )}
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              </div>

              <StandardInput
                label="عنوان کالا"
                value={newAuction.title}
                onChange={e => setNewAuction({...newAuction, title: e.target.value})}
                placeholder="مثلا: گوشی سامسونگ S23 Ultra"
              />

              <div className="grid grid-cols-2 gap-4">
                <CurrencyInput
                  label="قیمت پایه"
                  value={newAuction.basePrice}
                  onChange={val => setNewAuction({...newAuction, basePrice: val})}
                  placeholder="۰"
                />

                <SelectBox
                  label="مدت زمان"
                  value={newAuction.duration}
                  onChange={val => setNewAuction({...newAuction, duration: val})}
                  options={[
                    { label: '۱ ساعت', value: '1' },
                    { label: '۶ ساعت', value: '6' },
                    { label: '۲۴ ساعت', value: '24' },
                    { label: '۲ روز', value: '48' },
                    { label: '۳ روز', value: '72' },
                  ]}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2 px-1">دسته‌بندی</label>
                <div className="flex flex-wrap gap-2">
                  {AUCTION_CATEGORIES.filter(c => c !== 'همه').map(cat => (
                    <button
                      key={cat}
                      onClick={() => setNewAuction({...newAuction, category: cat})}
                      className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                        newAuction.category === cat 
                          ? 'bg-slate-800 text-white border-slate-800 dark:bg-white dark:text-slate-900' 
                          : 'bg-white dark:bg-slate-700 text-gray-500 border-gray-200 dark:border-slate-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handlePostAuction}
                className="w-full py-4 bg-gradient-to-r from-apple-blue to-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 active:scale-95 transition-transform mt-4"
              >
                انتشار مزایده
              </button>
            </div>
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
      `}</style>
    </div>
  );
};

export default Auctions;