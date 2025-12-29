import React, { InputHTMLAttributes, useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';

// --- Base Styles ---
const BASE_INPUT_CLASSES = "w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl px-4 py-4 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-apple-blue/50 focus:border-apple-blue transition-all duration-200 text-sm placeholder:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed";
const LABEL_CLASSES = "block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 px-1";

// --- 1. Standard Text Input ---
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export const StandardInput: React.FC<InputProps> = ({ label, icon, className, ...props }) => {
  return (
    <div className={className}>
      {label && <label className={LABEL_CLASSES}>{label}</label>}
      <div className="relative">
        <input className={BASE_INPUT_CLASSES} {...props} />
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

// --- 2. Currency Input (Auto 3-digit separator) ---
interface CurrencyInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  value: string | number;
  onChange: (rawValue: string) => void;
  unit?: string;
}

export const CurrencyInput: React.FC<CurrencyInputProps> = ({ label, value, onChange, unit = 'تومان', ...props }) => {
  
  const formatNumber = (val: string | number) => {
    if (!val) return '';
    const num = val.toString().replace(/,/g, '');
    if (isNaN(Number(num))) return val.toString();
    return Number(num).toLocaleString('en-US');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, '');
    // Allow only digits
    if (/^\d*$/.test(rawValue)) {
      onChange(rawValue);
    }
  };

  return (
    <div>
      {label && <label className={LABEL_CLASSES}>{label}</label>}
      <div className="relative">
        <input
          {...props}
          type="text" // Must be text to handle commas
          inputMode="numeric"
          value={formatNumber(value)}
          onChange={handleChange}
          className={`${BASE_INPUT_CLASSES} text-center font-bold tracking-wider text-lg dir-ltr`}
        />
        {unit && value ? (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium pointer-events-none">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
};

// --- 3. Custom Select Box (Replaced Native Select) ---
interface SelectBoxProps {
  label?: string;
  options: { label: string; value: string | number }[];
  placeholder?: string;
  value: string | number;
  onChange: (value: string) => void;
  searchable?: boolean;
}

export const SelectBox: React.FC<SelectBoxProps> = ({ label, options, placeholder = 'انتخاب کنید...', value, onChange, searchable = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => String(opt.value) === String(value));

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div ref={containerRef} className="relative">
      {label && <label className={LABEL_CLASSES}>{label}</label>}
      
      {/* Trigger Button */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`${BASE_INPUT_CLASSES} cursor-pointer flex items-center justify-between active:scale-[0.99] ${isOpen ? 'ring-2 ring-apple-blue/50 border-apple-blue' : ''}`}
      >
        <span className={selectedOption ? 'text-slate-900 dark:text-white font-medium' : 'text-gray-400'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown 
          size={20} 
          className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden z-50 animate-[fadeIn_0.2s_ease-out]">
           
           {/* Optional Search */}
           {searchable && (
             <div className="p-2 border-b border-gray-100 dark:border-slate-700">
               <div className="relative">
                 <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input 
                    type="text" 
                    placeholder="جستجو..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-700 rounded-xl py-2 pr-9 pl-3 text-sm focus:outline-none dark:text-white"
                    autoFocus
                 />
               </div>
             </div>
           )}

           <div className="max-h-60 overflow-y-auto p-1 custom-scrollbar">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <div
                    key={opt.value}
                    onClick={() => {
                      onChange(String(opt.value));
                      setIsOpen(false);
                      setSearchTerm('');
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors text-sm ${
                      String(value) === String(opt.value)
                        ? 'bg-apple-blue/10 text-apple-blue font-bold dark:bg-apple-blue dark:text-white'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {String(value) === String(opt.value) && <Check size={16} />}
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-gray-400">گزینه‌ای یافت نشد</div>
              )}
           </div>
        </div>
      )}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

// --- 4. Radio Group ---
interface RadioOption {
  label: string;
  value: string;
}

interface RadioGroupProps {
  label?: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ label, options, value, onChange }) => {
  return (
    <div>
      {label && <label className={LABEL_CLASSES}>{label}</label>}
      <div className="flex gap-2">
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className={`flex-1 py-3.5 px-4 rounded-2xl text-sm font-bold transition-all border flex items-center justify-center gap-2 relative overflow-hidden ${
                isSelected
                  ? 'bg-apple-blue/10 text-apple-blue border-apple-blue dark:bg-apple-blue dark:text-white dark:border-transparent shadow-sm'
                  : 'bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
              type="button"
            >
              {isSelected && <Check size={16} className="animate-in zoom-in duration-200" />}
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// --- 5. Styled Textarea ---
interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const StandardTextarea: React.FC<TextAreaProps> = ({ label, className, ...props }) => {
  return (
    <div className={className}>
      {label && <label className={LABEL_CLASSES}>{label}</label>}
      <textarea className={`${BASE_INPUT_CLASSES} min-h-[120px] resize-none leading-7`} {...props} />
    </div>
  );
};
