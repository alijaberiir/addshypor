import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Send, Image as ImageIcon, MoreVertical, Trash2, Ban, Flag, Check } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

interface Message {
  id: number;
  type: 'text' | 'image';
  content: string;
  isMe: boolean;
  time: string;
}

const ChatDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { showToast } = useToast();
  const [msg, setMsg] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Mock messages
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, type: 'text', content: 'سلام، وقت بخیر', isMe: true, time: '10:00' },
    { id: 2, type: 'text', content: 'سلام، بفرمایید', isMe: false, time: '10:05' },
    { id: 3, type: 'text', content: 'آگهی آیفون ۱۳ هنوز موجوده؟', isMe: true, time: '10:06' },
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if(!msg.trim()) return;
    setMessages([...messages, { 
      id: Date.now(), 
      type: 'text',
      content: msg, 
      isMe: true, 
      time: new Date().toLocaleTimeString('fa-IR', {hour: '2-digit', minute:'2-digit'}) 
    }]);
    setMsg('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setMessages([...messages, {
        id: Date.now(),
        type: 'image',
        content: url,
        isMe: true,
        time: new Date().toLocaleTimeString('fa-IR', {hour: '2-digit', minute:'2-digit'})
      }]);
    }
  };

  // Menu Actions
  const handleDeleteChat = () => {
    showToast('تاریخچه چت حذف شد', 'success');
    navigate(-1);
  };

  const handleBlockUser = () => {
    showToast('کاربر مسدود شد', 'info');
    setIsMenuOpen(false);
  };

  const handleReportUser = () => {
    showToast('گزارش تخلف ثبت شد', 'success');
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-gray-100 h-screen flex flex-col relative">
      
      {/* Click Outside to Close Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-20 bg-transparent" onClick={() => setIsMenuOpen(false)} />
      )}

      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md px-4 py-3 flex items-center gap-3 border-b border-gray-200 sticky top-0 z-30 pt-safe-top">
        <button onClick={() => navigate(-1)} className="text-slate-600 p-2 -mr-2 active:scale-95 transition-transform">
          <ArrowRight />
        </button>
        <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden shrink-0">
           <img src={`https://picsum.photos/100/100?random=${id}`} className="w-full h-full object-cover"/>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-sm text-slate-800">کاربر {id}</h3>
          <span className="text-[10px] text-green-500 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"/>
            آنلاین
          </span>
        </div>

        {/* Three Dots Menu */}
        <div className="relative">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 active:scale-95 transition-all text-slate-600"
          >
            <MoreVertical size={20} />
          </button>

          {/* Dropdown */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden animate-[scaleIn_0.2s_ease-out] origin-top-left z-40">
              <button 
                onClick={handleDeleteChat}
                className="w-full text-right px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 transition-colors"
              >
                <Trash2 size={16} />
                حذف تاریخچه
              </button>
              <button 
                onClick={handleBlockUser}
                className="w-full text-right px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors"
              >
                <Ban size={16} />
                مسدود کردن
              </button>
              <button 
                onClick={handleReportUser}
                className="w-full text-right px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors border-t border-gray-50 dark:border-slate-700"
              >
                <Flag size={16} />
                گزارش مشکل
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {messages.map(m => (
          <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] p-2 rounded-2xl text-sm leading-6 ${
              m.isMe 
                ? 'bg-apple-blue text-white rounded-br-none shadow-md shadow-blue-500/10' 
                : 'bg-white text-slate-800 rounded-bl-none shadow-sm'
            }`}>
              {m.type === 'image' ? (
                <div className="rounded-xl overflow-hidden mb-1">
                  <img src={m.content} alt="sent" className="max-w-full h-auto" />
                </div>
              ) : (
                <div className="px-2 pt-1">{m.content}</div>
              )}
              
              <div className={`text-[9px] px-2 pb-1 text-right opacity-70 ${m.isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                {m.time}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-white p-3 pb-safe border-t border-gray-200 flex gap-2 items-center fixed bottom-0 left-0 right-0 z-20">
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-gray-400 hover:text-apple-blue transition-colors"
        >
          <ImageIcon size={24} />
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
        </button>
        <input 
          value={msg}
          onChange={e => setMsg(e.target.value)}
          placeholder="پیام خود را بنویسید..."
          className="flex-1 bg-gray-100 h-10 rounded-full px-4 text-sm outline-none focus:ring-2 focus:ring-apple-blue/50 transition-all"
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button 
          onClick={handleSend}
          className="w-10 h-10 bg-apple-blue text-white rounded-full flex items-center justify-center active:scale-95 transition-transform shadow-lg shadow-blue-500/20"
        >
          <Send size={18} />
        </button>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default ChatDetail;