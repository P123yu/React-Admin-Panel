import { clsx } from "clsx";
import { Box, ChevronRight, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MENU_ITEMS } from "../config/menu";
import { useLayout } from "../context/LayoutContext";
import type { MenuItem } from "../types/menu";

export const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar, isMobile } = useLayout();
  const location = useLocation();

  // State to track which parent menu is expanded
  const [expandedMenuId, setExpandedMenuId] = useState<string | null>(null);

  const handleSubmenuToggle = (id: string) => {
    if (expandedMenuId === id) {
      setExpandedMenuId(null); // Close
    } else {
      if (!isSidebarOpen && !isMobile) toggleSidebar(); // Auto-open sidebar
      setExpandedMenuId(id); // Open
    }
  };

  // --- RENDER HELPERS ---

  // 1. Render a Single Link Item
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
          isChild && "py-2 text-sm", // Smaller padding for children
        )}
      >
        {/* Only show icon if provided. For children, indentation replaces icon if missing */}
        {Icon ? (
          <Icon size={isChild ? 18 : 22} className="flex-shrink-0" />
        ) : isChild ? (
          <span className="w-[18px]" /> // Placeholder for alignment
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

        {/* Collapsed Tooltip (Only for Top Level Items) */}
        {!isSidebarOpen && !isMobile && !isChild && (
          <div className="absolute left-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap shadow-lg">
            {item.label}
          </div>
        )}
      </Link>
    );
  };

  // 2. Render a Submenu Group
  const renderSubMenu = (item: MenuItem) => {
    const Icon = item.icon;
    const isExpanded = expandedMenuId === item.id;
    // Check if any child is currently active to highlight parent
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

        {/* Dropdown Content */}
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
        {/* Header / Logo */}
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

        {/* Scrollable Navigation Area */}
        {/* Added overflow-x-hidden here */}
        <nav className="p-4 space-y-1 overflow-y-auto overflow-x-hidden custom-scrollbar flex-1">
          {MENU_ITEMS.map((item) => {
            if (item.type === "sub") return renderSubMenu(item);
            return renderLink(item);
          })}
        </nav>
      </aside>
    </>
  );
};
