import { Outlet } from 'react-router-dom';
import { BottomNavbar } from './BottomNavbar';
import { DesktopSidebar } from './DesktopSidebar';
import { useLocation } from 'react-router-dom';

export function MainLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <DesktopSidebar />
      <main className="flex-1 min-h-screen pb-[52px] md:pb-0 max-w-[640px] mx-auto w-full border-x border-border/50">
        <Outlet />
      </main>
      <BottomNavbar />
    </div>
  );
}
