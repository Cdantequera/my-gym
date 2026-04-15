import { Outlet, NavLink } from 'react-router-dom';
import { Home, Dumbbell, BookOpen, CalendarHeart } from 'lucide-react';

export default function AppLayout() {
  const navItems = [
    { to: '/', icon: Home, label: 'Inicio' },
    { to: '/workout', icon: Dumbbell, label: 'Entrenar' },
    { to: '/library', icon: BookOpen, label: 'Ejercicios' },
    { to: '/history', icon: CalendarHeart, label: 'Historial' },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-[env(safe-area-inset-bottom)]">
      {/* Main Content Area */}
      <main className="flex-1 pb-20 overflow-y-auto">
        <div className="max-w-md mx-auto h-full p-4">
          <Outlet />
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-[var(--color-surface)] border-t border-[var(--color-surface-hover)] z-50">
        <div className="max-w-md mx-auto flex justify-around items-center h-16 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                  isActive ? 'text-[var(--color-primary)]' : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              <item.icon size={24} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
