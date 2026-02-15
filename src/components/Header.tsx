import { clsx } from "clsx";
import {
  Bell,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLayout } from "../context/LayoutContext";
import { useUserStore } from "../store/useUserStore"; // Import Store

export const Header = () => {
  const { toggleSidebar, isDarkMode, toggleTheme } = useLayout();

  // Get user and logout function from Zustand
  const { user, logout } = useUserStore();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle Logout
  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    // You might want to redirect here, e.g., navigate('/login')
  };

  // If no user is logged in, you might show a Login button instead
  if (!user) return null; // Or return a different header

  return (
    <header className="h-16 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-20 px-4 flex items-center justify-between transition-colors duration-300">
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:flex items-center bg-white dark:bg-gray-800 rounded-full px-4 py-1.5 border border-gray-200 dark:border-gray-700 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20 transition-all shadow-sm">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm ml-2 w-48 text-gray-700 dark:text-gray-200 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative ml-2" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 focus:outline-none"
          >
            <div className="relative">
              <img
                src={user.avatar}
                alt="User"
                className="w-9 h-9 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
            </div>
          </button>

          <div
            className={clsx(
              "absolute right-0 mt-3 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 transform transition-all duration-200 origin-top-right overflow-hidden",
              isProfileOpen
                ? "opacity-100 scale-100 visible"
                : "opacity-0 scale-95 invisible",
            )}
          >
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt="User"
                  className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-gray-600 shadow-sm"
                />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white leading-tight">
                    {user.name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-2">
              <Link
                to="/profile"
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg transition-colors group"
                onClick={() => setIsProfileOpen(false)}
              >
                <User
                  size={18}
                  className="text-gray-400 group-hover:text-primary-500"
                />
                Profile
              </Link>

              <Link
                to="/settings"
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg transition-colors group"
                onClick={() => setIsProfileOpen(false)}
              >
                <Settings
                  size={18}
                  className="text-gray-400 group-hover:text-primary-500"
                />
                Edit Profile
              </Link>

              <button
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 rounded-lg transition-colors group"
                onClick={() => console.log("Restoring...")}
              >
                <RotateCcw
                  size={18}
                  className="text-gray-400 group-hover:text-primary-500"
                />
                Restore Defaults
              </button>

              <div className="my-1 border-t border-gray-100 dark:border-gray-700"></div>

              <button
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                onClick={handleLogout}
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
