import { Outlet } from 'react-router-dom';
import { MobileNav, DesktopSidebar } from './Navigation';
import { ChefHat } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';

export function AppLayout() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-ivory-mist">
      <DesktopSidebar />

      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-alabaster-grey z-50">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <ChefHat className="h-6 w-6 text-olive-leaf" />
            <span className="text-xl font-bold text-olive-leaf">Mise</span>
          </div>
          {user && (
            <div className="flex items-center gap-2">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="h-8 w-8 rounded-full"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-olive-leaf text-white flex items-center justify-center font-medium text-sm">
                  {user.name.charAt(0)}
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="lg:pl-64 pt-14 pb-20 lg:pt-0 lg:pb-0">
        <div className="max-w-6xl mx-auto p-4 lg:p-8">
          <Outlet />
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
