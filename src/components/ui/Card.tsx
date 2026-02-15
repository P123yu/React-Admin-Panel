import { clsx } from "clsx";
import React from "react";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string; // Add this to allow custom sizing/layout
}

export const Card = ({ children, title, className }: CardProps) => {
  return (
    <div
      className={clsx(
        // Base Styles (The "Global" Theme)
        "bg-white dark:bg-dark-surface p-6 rounded-xl shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300",
        // Custom classes passed from parent
        className,
      )}
    >
      {title && (
        <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
};
