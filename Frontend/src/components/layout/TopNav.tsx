import { useState } from 'react';
import { Bell, Search, Moon, Sun, Command } from 'lucide-react';

export const TopNav = () => {
  const [isDark, setIsDark] = useState(true);
  const [notifications] = useState(3);

  return (
    <header className="h-16 glass-card rounded-none border-x-0 border-t-0 sticky top-0 z-40">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Search cases, DCAs, or press ⌘K..."
              className="w-full pl-11 pr-20 py-2.5 rounded-lg bg-background-secondary border border-border text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-background-tertiary border border-border text-xs text-foreground-muted hidden sm:inline-flex items-center gap-1">
              <Command className="w-3 h-3" />K
            </kbd>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 ml-6">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 rounded-lg hover:bg-accent transition-colors"
          >
            {isDark ? (
              <Moon className="w-5 h-5 text-foreground-secondary" />
            ) : (
              <Sun className="w-5 h-5 text-foreground-secondary" />
            )}
          </button>

          {/* Notifications */}
          <button className="relative p-2.5 rounded-lg hover:bg-accent transition-colors">
            <Bell className="w-5 h-5 text-foreground-secondary" />
            {notifications > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-destructive text-[10px] text-destructive-foreground font-bold flex items-center justify-center animate-pulse">
                {notifications}
              </span>
            )}
          </button>

          {/* Quick Actions */}
          <button className="btn-primary text-sm py-2.5 hidden sm:flex items-center gap-2">
            + New Case
          </button>
        </div>
      </div>
    </header>
  );
};
