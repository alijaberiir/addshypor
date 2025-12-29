import React, { useState } from 'react';
import { Category } from '../types';
import { ChevronLeft, ChevronDown, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SUB_CATEGORIES: Record<string, string[]> = {
  [Category.VEHICLES]: ['سواری', 'موتورسیکلت', 'قطعات و لوازم', 'سنگین'],
  [Category.REAL_ESTATE]: ['فروش مسکونی', 'اجاره مسکونی', 'فروش اداری', 'اجاره اداری', 'زمین و باغ'],
  [Category.ELECTRONICS]: ['موبایل', 'تبلت', 'لپ‌تاپ', 'کنسول بازی', 'صوتی و تصویری'],
  [Category.HOME]: ['مبلمان', 'وسایل آشپزخانه', 'تزئینی', 'فرش'],
  [Category.PERSONAL]: ['کیف و کفش', 'لباس', 'ساعت', 'آرایشی'],
  [Category.JOBS]: ['اداری', 'فنی', 'آموزشی', 'خدماتی'],
};

const Categories: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const navigate = useNavigate();

  const toggleCategory = (cat: string) => {
    if (expanded === cat) {
      setExpanded(null);
    } else {
      setExpanded(cat);
    }
  };

  return (
    <div className="pt-16 pb-24 px-4 min-h-screen">
      <h1 className="text-2xl font-black text-slate-800 mb-6">دسته‌بندی‌ها</h1>
      <div className="space-y-3">
        {Object.values(Category).filter(c => c !== Category.ALL).map((cat, idx) => {
          const isExpanded = expanded === cat;
          const subs = SUB_CATEGORIES[cat] || [];

          return (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300">
              <div 
                onClick={() => toggleCategory(cat)}
                className={`p-5 flex items-center justify-between cursor-pointer active:bg-gray-50 ${isExpanded ? 'bg-gray-50/50' : ''}`}
              >
                <span className={`font-bold transition-colors ${isExpanded ? 'text-apple-blue' : 'text-slate-700'}`}>{cat}</span>
                {isExpanded ? <ChevronDown className="text-apple-blue" size={20} /> : <ChevronLeft className="text-gray-300" size={20} />}
              </div>
              
              {isExpanded && (
                <div className="bg-gray-50/30 border-t border-gray-100">
                  {subs.map((sub, sIdx) => (
                    <div 
                      key={sIdx}
                      onClick={() => navigate(`/?search=${sub}`)} // Simulating navigation
                      className="p-4 pr-8 flex items-center gap-3 text-sm text-slate-600 hover:bg-white cursor-pointer border-b border-gray-100 last:border-0"
                    >
                       <Circle size={6} className="text-gray-300 fill-gray-300" />
                       {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;