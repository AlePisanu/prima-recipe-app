import { translations } from "../../constants/translations";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: string[];
  error?: string;
  ref?: React.Ref<HTMLSelectElement>;
}

export const Select = ({
  label,
  options,
  error,
  className = "",
  ref,
  ...props
}: SelectProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <select
        ref={ref}
        className={`form-input bg-white ${className}`}
        {...props}
      >
        <option value="">{translations.ui.selectPlaceholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
};
