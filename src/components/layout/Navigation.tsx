import { NavLink } from 'react-router-dom';
import { ChefHat, Calendar, ShoppingCart, Settings, Package } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';

const navItems = [
  { to: '/recipes', label: 'Recipes', icon: ChefHat },
  { to: '/meal-plan', label: 'Meal Plan', icon: Calendar },
  { to: '/shopping', label: 'Shopping', icon: ShoppingCart },
  { to: '/pantry', label: 'Pantry', icon: Package },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-alabaster-grey lg:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.slice(0, 4).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                isActive ? 'text-olive-leaf' : 'text-khaki-beige hover:text-olive-leaf'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export function DesktopSidebar() {
  const { user, logout } = useAuthStore();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-alabaster-grey">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 h-16 border-b border-alabaster-grey">
        <ChefHat className="h-8 w-8 text-olive-leaf" />
        <span className="text-2xl font-bold text-olive-leaf">Mise</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                isActive
                  ? 'bg-olive-leaf text-white'
                  : 'text-olive-leaf hover:bg-ivory-mist'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      {user && (
        <div className="px-4 py-4 border-t border-alabaster-grey">
          <div className="flex items-center gap-3 px-3 py-2">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.name}
                className="h-8 w-8 rounded-full"
              />
            ) : (
              <div className="h-8 w-8 rounded-full bg-olive-leaf text-white flex items-center justify-center font-medium">
                {user.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-olive-leaf truncate">
                {user.name}
              </p>
              <button
                onClick={logout}
                className="text-xs text-khaki-beige hover:text-olive-leaf transition-colors cursor-pointer"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
