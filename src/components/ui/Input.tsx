import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="relative">
        <label
          htmlFor={inputId}
          className="block text-xs uppercase tracking-wider font-semibold text-neutral-500 mb-2"
        >
          {label}
          {hint && (
            <span className="text-neutral-400 font-normal lowercase ml-1">
              ({hint})
            </span>
          )}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={[
            "w-full bg-transparent border-b border-neutral-300 py-3 text-charcoal text-sm placeholder-neutral-400 transition-colors",
            "focus:outline-none focus:border-charcoal focus:shadow-[0_1px_0_0_#2D2D2D]",
            error ? "border-red-500" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";
