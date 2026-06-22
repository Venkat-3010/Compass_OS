import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Inbox, GitBranch, FlaskConical,
  BookOpen, RotateCcw, Skull, Bot, Settings, Compass
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/inbox', icon: Inbox, label: 'Inbox' },
  { to: '/decisions', icon: GitBranch, label: 'Decisions' },
  { to: '/experiments', icon: FlaskConical, label: 'Experiments' },
  { to: '/lessons', icon: BookOpen, label: 'Lessons' },
  { to: '/reviews', icon: RotateCcw, label: 'Reviews' },
  { to: '/graveyard', icon: Skull, label: 'Graveyard' },
  { to: '/ai-coach', icon: Bot, label: 'AI Coach' },
];

export default function Sidebar() {
  return (
    <aside className="w-56 flex-shrink-0 h-screen bg-bg-surface border-r border-border flex flex-col">
      <div className="flex items-center gap-2.5 px-4 py-5 border-b border-border">
        <div className="w-7 h-7 bg-accent rounded-md flex items-center justify-center">
          <Compass size={14} className="text-white" />
        </div>
        <span className="font-semibold text-sm text-text-primary tracking-tight">Compass OS</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => isActive ? 'nav-item-active' : 'nav-item'}
          >
            <Icon size={15} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-2">
        <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-item-active' : 'nav-item'}>
          <Settings size={15} />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}
