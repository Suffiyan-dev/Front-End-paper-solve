import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { User } from 'lucide-react';
import { Logo } from './Logo';
import { cn } from '../lib/utils';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/workspace', label: 'Workspace' },
  { to: '/settings', label: 'Settings' },
];

/** The signed-in top bar: the wordmark, three places, and who is using it. */
const AppHeader: React.FC = () => (
  <header className="sticky top-0 z-20 border-b border-rule bg-paper">
    <div className="container flex h-16 items-center justify-between gap-4">
      <Link to="/" aria-label="PaperSolve home" className="rounded-pill"><Logo /></Link>
      <nav aria-label="Main" className="flex items-center gap-1">
        {LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => cn(
              'hidden h-10 items-center rounded-pill px-3 text-md motion-calm sm:inline-flex',
              isActive ? 'text-ink underline decoration-accent decoration-2 underline-offset-8' : 'text-muted hover:text-ink',
            )}
          >
            {label}
          </NavLink>
        ))}
        <Link to="/settings" aria-label="Your account" className="ml-2 grid h-10 w-10 place-items-center rounded-full border border-rule-2 text-muted motion-calm hover:border-muted hover:text-ink">
          <User aria-hidden="true" size={18} />
        </Link>
      </nav>
    </div>
  </header>
);

export default AppHeader;
