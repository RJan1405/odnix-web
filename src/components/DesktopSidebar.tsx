import { Home, Clapperboard, Compass, User, Settings, Plus, FileText, Film } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'home', path: '/', icon: Home, label: 'Home' },
  { id: 'omzo', path: '/omzo', icon: Clapperboard, label: 'Omzo' },
  { id: 'explore', path: '/explore', icon: Compass, label: 'Explore' },
  { id: 'profile', path: '/profile', icon: User, label: 'Profile' },
  { id: 'settings', path: '/settings', icon: Settings, label: 'Settings' },
];

export function DesktopSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="hidden md:flex flex-col w-[64px] lg:w-[220px] h-screen sticky top-0 border-r border-border bg-card">
      <div className="p-4 lg:px-5 flex items-center h-[52px]">
        <h1 className="text-[18px] font-bold text-foreground hidden lg:block">Odnix</h1>
        <span className="text-[18px] font-bold text-foreground lg:hidden block text-center w-full">O</span>
      </div>
      <nav className="flex-1 py-1 px-2 lg:px-3 space-y-0.5">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-[14px]',
                isActive
                  ? 'bg-primary/10 text-primary font-semibold border border-primary/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent'
              )}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" strokeWidth={isActive ? 2.2 : 1.7} />
              <span className="hidden lg:block">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Create button */}
      <div className="p-3 lg:px-4 border-t border-border">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 bg-primary text-primary-foreground rounded-lg text-[14px] font-semibold active:scale-95 transition-transform justify-center lg:justify-start">
          <Plus className="w-5 h-5 flex-shrink-0" />
          <span className="hidden lg:block">Create</span>
        </button>
      </div>
    </aside>
  );
}
