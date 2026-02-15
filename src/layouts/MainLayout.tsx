import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { useLayout } from '../context/LayoutContext';
import { clsx } from 'clsx';

export const MainLayout = () => {
  const { isSidebarOpen, isMobile } = useLayout();

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      
      <div 
        className={clsx(
          "flex-1 flex flex-col min-h-screen transition-all duration-300",
          isSidebarOpen && !isMobile ? "ml-64" : "ml-0 lg:ml-20"
        )}
      >
        <Header />
        <main className="p-6 flex-1 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};