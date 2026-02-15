import { clsx } from "clsx";
import React, { forwardRef } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
        <select
          ref={ref}
          className={clsx(
            "w-full px-4 py-2 rounded-lg border bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-white transition-all outline-none",
            "focus:ring-2 focus:ring-primary-500 focus:border-transparent",
            "border-gray-300 dark:border-gray-700",
            error ? "border-red-500 focus:ring-red-500" : "",
            className,
          )}
          {...props}
        >
          <option value="" disabled>
            Select an option
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";
