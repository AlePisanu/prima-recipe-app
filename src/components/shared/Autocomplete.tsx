import { useState, useRef, useCallback } from "react";
import { translations } from "../../constants/translations";
import { Input } from "./Input";
import { useClickOutside } from "../../hooks/useClickOutside";

interface AutocompleteProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  suggestions: string[];
  isLoading?: boolean;
  error?: string;
}

export const Autocomplete = ({
  label,
  placeholder,
  value,
  onChange,
  suggestions,
  isLoading,
  error,
}: AutocompleteProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  useClickOutside(wrapperRef, () => setIsOpen(false));

  const handleSelect = useCallback((item: string) => {
    onChange(item);
    setIsOpen(false);
  }, [onChange]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setIsOpen(true);
  };

  return (
    <div ref={wrapperRef} className="relative w-full space-y-2">
      <Input
        label={label}
        placeholder={placeholder}
        value={value}
        onChange={handleOnChange}
        onFocus={() => setIsOpen(true)}
      />

      {isOpen && (suggestions.length > 0 || isLoading) && (
        <ul role="listbox" className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-auto">
          {isLoading ? (
            <li className="p-4 text-center text-slate-400 text-sm" role="option">
              {translations.ui.loadingSuggestion}
            </li>
          ) : (
            suggestions.map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="flex items-center justify-between cursor-pointer hover:bg-indigo-50 transition-colors border-b border-slate-50 last:border-none"
              >
                <button
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`text-sm w-full px-4 py-3 flex items-center justify-between hover:bg-indigo-50 text-left ${value === item
                    ? "font-bold text-indigo-600"
                    : "text-slate-700"
                    }`}
                >
                  {item}
                </button>
              </li>
            ))
          )}
        </ul>
      )}
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
};
