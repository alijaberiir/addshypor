import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Trash2, AlertTriangle, BadgeCheck, X, Check, MoreVertical, ShieldAlert, ChevronRight } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

interface Chat {
  id: number;
  name: string;
  lastMsg: string;
  time: string;
  unread: number;
  avatar: string;
  isVerified: boolean;
  isOnline: boolean;
}

const INITIAL_CHATS: Chat[] = [
  { 
    id: 1, 
    name: 'مهرداد محمدی', 
    lastMsg: 'سلام، گوشی هنوز موجوده؟ قصد خرید دارم اگر تخفیف بدید.', 
    time: '۱۰:۳۰', 
    unread: 2, 
    avatar: 'https://picsum.photos/100/100?random=1', 
    isVerified: true,
    isOnline: true
  },
  { 
    id: 2, 
    name: 'سارا احمدی', 
    lastMsg: 'قیمت آخرش چند؟', 
    time: 'دیروز', 
    unread: 0, 
    avatar: 'https://picsum.photos/100/100?random=2', 
    isVerified: false,
    isOnline: false
  },
  { 
    id: 3, 
    name: 'پشتیبانی شیپور', 
    lastMsg: 'خوش آمدید! چطور می‌توانیم کمک کنیم؟', 
    time: 'دوشنبه', 
    unread: 1, 
    avatar: 'https://picsum.photos/100/100?random=3', 
    isVerified: true,
    isOnline: true
  },
  { 
    id: 4, 
    name: 'رضا کلهر', 
    lastMsg: 'کی می‌تونم برای بازدید بیام؟', 
    time: 'جمعه', 
    unread: 0, 
    avatar: 'https://picsum.photos/100/100?random=4', 
    isVerified: false,
    isOnline: false
  },
];

// Swipeable Item Component
const SwipeableChatItem: React.FC<{
  chat: Chat;
  onDelete: (id: number) => void;
  onReport: (chat: Chat) => void;
  onClick: (id: number) => void;
}> = ({ chat, onDelete, onReport, onClick }) => {
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const itemRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX.current;
    
    // Limit swipe range
    if (diff > -150 && diff < 150) {
      setOffsetX(diff);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (offsetX > 100) {
      // Swiped Right -> Delete
      onDelete(chat.id);
      setOffsetX(0); 
    } else if (offsetX < -100) {
      // Swiped Left -> Report
      onReport(chat);
      setOffsetX(0);
    } else {
      // Reset
      setOffsetX(0);
    }
  };

  // Background Color based on swipe direction
  const getBgColor = () => {
    if (offsetX > 0) return 'bg-red-500'; // Right swipe (Delete)
    if (offsetX < 0) return 'bg-orange-500'; // Left swipe (Report)
    return 'bg-white';
  };

  return (
    <div className="relative overflow-hidden mb-3 rounded-2xl select-none">
      {/* Background Actions */}
      <div className={`absolute inset-0 flex items-center justify-between px-6 transition-colors ${getBgColor()}`}>
        <div className={`flex items-center gap-2 text-white font-bold transition-opacity duration-200 ${offsetX > 50 ? 'opacity-100' : 'opacity-0'}`}>
           <Trash2 size={24} />
           <span>حذف</span>
        </div>
        <div className={`flex items-center gap-2 text-white font-bold transition-opacity duration-200 ${offsetX < -50 ? 'opacity-100' : 'opacity-0'}`}>
           <span>گزارش</span>
           <AlertTriangle size={24} />
        </div>
      </div>

      {/* Foreground Content */}
      <div 
        ref={itemRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => Math.abs(offsetX) < 5 && onClick(chat.id)}
        style={{ transform: `translateX(${offsetX}px)`, transition: isDragging ? 'none' : 'transform 0.3s ease-out' }}
        className="relative bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 active:scale-[0.99] transition-transform cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
             <img src={chat.avatar} alt={chat.name} className="w-14 h-14 rounded-full object-cover bg-gray-100 dark:bg-slate-700" />
             {chat.isOnline && (
               <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
             )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1">
                {chat.name}
                {chat.isVerified && <BadgeCheck size={14} className="text-blue-500 fill-blue-500/10" />}
              </h3>
              <span className={`text-[10px] font-medium ${chat.unread > 0 ? 'text-apple-blue' : 'text-gray-400'}`}>
                {chat.time}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <p className={`text-xs truncate max-w-[85%] ${chat.unread > 0 ? 'text-slate-800 dark:text-white font-bold' : 'text-gray-500 dark:text-gray-400'}`}>
                {chat.lastMsg}
              </p>
              {chat.unread > 0 && (
                <div className="w-5 h-5 bg-apple-blue text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-md shadow-blue-500/30">
                  {chat.unread}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatList: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  
  // Modal States
  const [reportModal, setReportModal] = useState<{ isOpen: boolean; chat: Chat | null }>({ isOpen: false, chat: null });
  const [reportReason, setReportReason] = useState('');

  const filteredChats = chats.filter(c => 
    c.name.includes(searchQuery) || c.lastMsg.includes(searchQuery)
  );

  const handleDelete = (id: number) => {
    // Vibrate for feedback if supported
    if (navigator.vibrate) navigator.vibrate(50);
    setChats(prev => prev.filter(c => c.id !== id));
    showToast('گفتگو حذف شد', 'info');
  };

  const handleReportOpen = (chat: Chat) => {
    // Vibrate for feedback if supported
    if (navigator.vibrate) navigator.vibrate(50);
    setReportModal({ isOpen: true, chat });
  };

  const submitReport = () => {
    if (!reportReason) return;
    showToast(`گزارش تخلف برای ${reportModal.chat?.name} ثبت شد.`, 'success');
    setReportModal({ isOpen: false, chat: null });
    setReportReason('');
  };

  return (
    <div className="min-h-screen bg-apple-bg dark:bg-slate-900 pb-24 transition-colors">
      
      {/* Header & Search */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-apple-divider dark:border-slate-700 px-4 pt-4 pb-2">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-4 px-2">پیام‌ها</h1>
          
          <div className="relative mb-2">
            <input 
              type="text" 
              placeholder="جستجو در گفتگوها..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 bg-gray-100 dark:bg-slate-800 border-none rounded-xl pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-apple-blue/50 transition-all dark:text-white placeholder-gray-400"
            />
            <Search className="absolute right-3 top-3 text-gray-400" size={18} />
          </div>
          
          <div className="flex items-center gap-2 mb-2 px-1">
             <div className="flex items-center gap-1 text-[10px] text-gray-400 bg-gray-50 dark:bg-slate-800 px-2 py-1 rounded-md">
               <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
               کشیدن به راست: حذف
             </div>
             <div className="flex items-center gap-1 text-[10px] text-gray-400 bg-gray-50 dark:bg-slate-800 px-2 py-1 rounded-md">
               <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
               کشیدن به چپ: گزارش
             </div>
          </div>
        </div>
      </div>
      
      {/* List */}
      <div className="p-4 overflow-hidden max-w-2xl mx-auto">
        {filteredChats.map(chat => (
          <SwipeableChatItem 
            key={chat.id} 
            chat={chat} 
            onDelete={handleDelete}
            onReport={handleReportOpen}
            onClick={(id) => navigate(`/chat/${id}`)}
          />
        ))}

        {filteredChats.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500">
            <Search size={48} className="mb-4 opacity-20" />
            <p>نتیجه‌ای یافت نشد</p>
          </div>
        )}
      </div>

      {/* Report Modal */}
      {reportModal.isOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setReportModal({isOpen: false, chat: null})} />
          <div className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[400px] md:h-auto md:bottom-auto md:rounded-3xl bg-white dark:bg-slate-800 rounded-t-3xl z-[60] p-6 shadow-2xl animate-[slideUp_0.3s_ease-out] md:animate-[scaleIn_0.3s_ease-out]">
             <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-red-500">
                  <ShieldAlert size={24} />
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white">گزارش تخلف</h3>
                </div>
                <button onClick={() => setReportModal({isOpen: false, chat: null})} className="p-2 bg-gray-100 dark:bg-slate-700 rounded-full text-slate-500 dark:text-slate-300">
                  <X size={20} />
                </button>
             </div>
             
             <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
               لطفا دلیل گزارش کاربر <span className="font-bold text-slate-800 dark:text-white">"{reportModal.chat?.name}"</span> را انتخاب کنید:
             </p>

             <div className="space-y-2 mb-6">
               {['کلاهبرداری و درخواست بیعانه', 'مزاحمت و توهین', 'کالای ممنوعه', 'اسپم و تبلیغات', 'سایر موارد'].map((reason) => (
                 <label key={reason} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-slate-700 cursor-pointer active:bg-gray-50 dark:active:bg-slate-700 transition-colors">
                    <input 
                      type="radio" 
                      name="reportReason" 
                      value={reason} 
                      onChange={(e) => setReportReason(e.target.value)}
                      checked={reportReason === reason}
                      className="w-5 h-5 text-apple-blue focus:ring-apple-blue"
                    />
                    <span className="text-sm text-slate-700 dark:text-slate-200">{reason}</span>
                 </label>
               ))}
             </div>

             <button 
               onClick={submitReport}
               disabled={!reportReason}
               className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-red-500/20 active:scale-95 transition-transform disabled:opacity-50"
             >
               ثبت گزارش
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
      `}</style>
    </div>
  );
};

export default ChatList;