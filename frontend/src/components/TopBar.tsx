import { Search, Plus, Bell, User } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import QuickCapture from './QuickCapture';

export default function TopBar() {
  const { logout } = useAuthStore();
  const [showCapture, setShowCapture] = useState(false);

  return (
    <>
      <header className="h-14 bg-bg-surface border-b border-border flex items-center px-6 gap-4">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full max-w-sm bg-bg-elevated border border-border rounded-md pl-9 pr-3 py-1.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <button
          onClick={() => setShowCapture(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} />
          Capture
        </button>
        <button className="btn-ghost p-2">
          <Bell size={15} />
        </button>
        <button onClick={logout} className="btn-ghost p-2">
          <User size={15} />
        </button>
      </header>
      {showCapture && <QuickCapture onClose={() => setShowCapture(false)} />}
    </>
  );
}
