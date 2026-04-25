import { SelectHTMLAttributes, forwardRef } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className = "", id, ...props }, ref) => {
    const selectId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="relative">
        <label
          htmlFor={selectId}
          className="block text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-2"
        >
          {label}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={[
              "w-full bg-transparent border-b border-neutral-300 py-3 text-charcoal text-sm transition-colors appearance-none cursor-pointer",
              "focus:outline-none focus:border-charcoal focus:shadow-[0_1px_0_0_#2D2D2D]",
              error ? "border-red-500" : "",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pb-1 text-neutral-500">
            <ChevronDown size={14} />
          </div>
        </div>
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
