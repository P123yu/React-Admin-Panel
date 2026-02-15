import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { useLayout } from "../context/LayoutContext";

export const Header = () => {
  const { toggleSidebar, isDarkMode, toggleTheme } = useLayout();

  return (
    <header className="h-16 bg-gray-50/80 dark:bg-dark-surface/80 backdrop-blur-md border-b border-gray-100 dark:border-dark-border sticky top-0 z-10 px-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
        >
          <Menu size={20} />
        </button>

        {/* Search Bar (Hidden on small mobile) */}
        <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-1.5 border border-transparent focus-within:border-primary-500 transition-all">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm ml-2 w-48 text-gray-700 dark:text-gray-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-500 to-purple-500 ml-2 cursor-pointer"></div>
      </div>
    </header>
  );
};
