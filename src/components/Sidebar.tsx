import { clsx } from "clsx";
import { Box, ChevronRight, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MENU_ITEMS } from "../config/menu";
import { useLayout } from "../context/LayoutContext";
import { useUserStore } from "../store/useUserStore"; // Import Store
import type { MenuItem } from "../types/menu";

export const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar, isMobile } = useLayout();
  // Get user data from Zustand
  const { user } = useUserStore(); 
  
  const location = useLocation();
  const [expandedMenuId, setExpandedMenuId] = useState<string | null>(null);

  const handleSubmenuToggle = (id: string) => {
    if (expandedMenuId === id) {
      setExpandedMenuId(null);
    } else {
      if (!isSidebarOpen && !isMobile) toggleSidebar();
      setExpandedMenuId(id);
    }
  };

  // --- RENDER HELPERS ---
  const renderLink = (item: MenuItem, isChild = false) => {
    const isActive = location.pathname === item.route;
    const Icon = item.icon;

    return (
      <Link
        key={item.id}
        to={item.route || "#"}
        className={clsx(
          "flex items-center gap-4 px-3 py-3 rounded-lg transition-all duration-200 group relative",
          isActive
            ? "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
            : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400",
          isChild && "py-2 text-sm",
        )}
      >
        {Icon ? (
          <Icon size={isChild ? 18 : 22} className="flex-shrink-0" />
        ) : isChild ? (
          <span className="w-[18px]" />
        ) : null}

        <span
          className={clsx(
            "whitespace-nowrap font-medium transition-all duration-300",
            !isSidebarOpen && !isMobile && !isChild
              ? "opacity-0 w-0 hidden"
              : "opacity-100",
          )}
        >
          {item.label}
        </span>

        {!isSidebarOpen && !isMobile && !isChild && (
          <div className="absolute left-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap shadow-lg">
            {item.label}
          </div>
        )}
      </Link>
    );
  };

  const renderSubMenu = (item: MenuItem) => {
    const Icon = item.icon;
    const isExpanded = expandedMenuId === item.id;
    const hasActiveChild = item.children?.some(
      (child) => location.pathname === child.route,
    );

    return (
      <div key={item.id} className="relative">
        <button
          onClick={() => handleSubmenuToggle(item.id)}
          className={clsx(
            "w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-200 group",
            hasActiveChild || isExpanded
              ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary-600",
          )}
        >
          <div className="flex items-center gap-4 overflow-hidden">
            {Icon && <Icon size={22} className="flex-shrink-0" />}
            <span
              className={clsx(
                "whitespace-nowrap font-medium transition-all duration-300",
                !isSidebarOpen && !isMobile && "opacity-0 w-0 hidden",
              )}
            >
              {item.label}
            </span>
          </div>

          {(isSidebarOpen || isMobile) && (
            <ChevronRight
              size={18}
              className={clsx(
                "transition-transform duration-200",
                isExpanded ? "rotate-90" : "rotate-0",
              )}
            />
          )}
        </button>

        <div
          className={clsx(
            "overflow-hidden transition-all duration-300 ease-in-out",
            isExpanded && (isSidebarOpen || isMobile)
              ? "max-h-96 opacity-100 mt-1"
              : "max-h-0 opacity-0",
          )}
        >
          <div className="flex flex-col space-y-1 ml-4 border-l border-gray-200 dark:border-gray-700 pl-3 my-1">
            {item.children?.map((child) => renderLink(child, true))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        .thin-scrollbar::-webkit-scrollbar { width: 5px; }
        .thin-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .thin-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
        .dark .thin-scrollbar::-webkit-scrollbar-thumb { background-color: #374151; }
        .thin-scrollbar { scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent; }
        .dark .thin-scrollbar { scrollbar-color: #374151 transparent; }
      `}</style>

      {/* Mobile Overlay */}
      <div
        className={clsx(
          "fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden",
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={toggleSidebar}
      />

      {/* Sidebar Container */}
      <aside
        className={clsx(
          "fixed top-0 left-0 z-30 h-screen bg-white dark:bg-dark-surface shadow-xl transition-all duration-300 ease-in-out border-r border-gray-100 dark:border-dark-border flex flex-col",
          isSidebarOpen
            ? "w-64 translate-x-0"
            : isMobile
              ? "-translate-x-full w-64"
              : "w-20",
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 dark:border-dark-border flex-shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-primary-500 p-2 rounded-lg text-white flex-shrink-0">
              <Box size={24} />
            </div>
            <span
              className={clsx(
                "font-bold text-xl whitespace-nowrap dark:text-white transition-opacity duration-200",
                !isSidebarOpen && !isMobile && "opacity-0 hidden",
              )}
            >
              Materio
            </span>
          </div>
          {isMobile && (
            <button
              onClick={toggleSidebar}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X size={20} className="dark:text-white" />
            </button>
          )}
        </div>

        {/* Navigation Area */}
        <nav className="p-4 space-y-1 overflow-y-auto overflow-x-hidden thin-scrollbar flex-1">
          
          {/* --- DYNAMIC USER PROFILE WIDGET --- */}
          {user && (
            <Link
              to="/profile"
              className={clsx(
                "flex items-center gap-3 p-3 mb-4 rounded-xl transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700",
                !isSidebarOpen && !isMobile ? "justify-center" : ""
              )}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={user.avatar} // FROM ZUSTAND
                  alt={user.name}   // FROM ZUSTAND
                  className="w-10 h-10 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
              </div>

              <div
                className={clsx(
                  "overflow-hidden transition-all duration-300",
                  !isSidebarOpen && !isMobile
                    ? "w-0 opacity-0 hidden"
                    : "w-auto opacity-100"
                )}
              >
                <h4 className="font-semibold text-sm text-gray-800 dark:text-white truncate">
                  {user.name} 
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {user.email}
                </p>
              </div>
            </Link>
          )}
          {/* --- END USER PROFILE WIDGET --- */}

          {MENU_ITEMS.map((item) => {
            if (item.type === "sub") return renderSubMenu(item);
            return renderLink(item);
          })}
        </nav>
      </aside>
    </>
  );
};