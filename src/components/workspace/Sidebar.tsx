import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Settings, User, MessageSquare, MoreVertical, PanelLeftClose, LogOut, LayoutGrid } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Logo } from '../Logo';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onNewQuestion?: () => void;
  onNavigate?: () => void;
}

// PLACEHOLDER: example history until saved questions come from the backend.
// Only subjects PaperSolve answers today appear here.
const history = {
  Today: [
    { id: '1', title: 'Electromagnetic induction', subject: 'Physics' },
    { id: '2', title: 'Series resistance', subject: 'Physics' },
  ],
  Yesterday: [
    { id: '3', title: "Newton's second law", subject: 'Physics' },
  ],
  'Previous 7 days': [
    { id: '4', title: 'Quadratic equations', subject: 'Maths' },
  ],
  Older: [
    { id: '5', title: 'Basic electricity', subject: 'Physics' },
  ],
};

const rowClass = 'flex min-h-10 w-full items-center gap-3 rounded-pill px-3 text-left text-md text-ink-2 motion-calm hover:bg-paper-3 hover:text-ink';

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle, onNewQuestion, onNavigate }) => (
  <aside
    aria-label="Workspace"
    className={cn(
      'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-rule bg-paper-2 motion-calm',
      isOpen ? 'translate-x-0' : '-translate-x-full',
      'lg:static lg:w-64 lg:translate-x-0',
      !isOpen && 'lg:hidden',
    )}
  >
    <div className="flex items-center justify-between gap-2 px-4 pt-4">
      <Link to="/" className="rounded-pill" aria-label="PaperSolve home"><Logo /></Link>
      <button type="button" onClick={onToggle} aria-label="Close sidebar"
        className="grid h-10 w-10 place-items-center rounded-pill text-muted motion-calm hover:bg-paper-3 hover:text-ink">
        <PanelLeftClose aria-hidden="true" size={18} />
      </button>
    </div>

    <div className="px-4 pb-2 pt-4">
      <Button className="w-full justify-start" onClick={onNewQuestion}>
        <Plus aria-hidden="true" size={18} />
        New question
      </Button>
    </div>

    <nav aria-label="Recent questions" className="flex-1 overflow-y-auto px-2 pb-4">
      {Object.entries(history).map(([period, items]) => (
        <div key={period} className="mt-5">
          <h2 className="mb-1 px-3 text-sm font-medium text-muted">{period}</h2>
          <ul className="flex flex-col gap-0.5">
            {items.map((item) => (
              <li key={item.id} className="group relative">
                <button type="button" onClick={onNavigate} className={cn(rowClass, 'pr-11')}>
                  <MessageSquare aria-hidden="true" size={16} className="shrink-0 text-muted" />
                  <span className="flex min-w-0 flex-col py-1.5">
                    <span className="truncate text-ink">{item.title}</span>
                    <span className="truncate text-sm text-muted">{item.subject}</span>
                  </span>
                </button>
                <button type="button" aria-label={`More options for ${item.title}`}
                  className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-pill text-muted opacity-100 motion-calm hover:bg-paper-2 hover:text-ink lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100">
                  <MoreVertical aria-hidden="true" size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-6 px-3 text-sm text-muted">Example history. Your own questions appear here once saving is connected.</p>
    </nav>

    <div className="border-t border-rule p-2">
      <div className="flex items-center gap-3 px-3 py-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-rule-2 text-muted">
          <User aria-hidden="true" size={18} />
        </span>
        <span className="min-w-0">
          {/* PLACEHOLDER: the signed-in student's name and level */}
          <span className="block truncate text-md text-ink">Student</span>
          <span className="block truncate text-sm text-muted">Preview, not signed in</span>
        </span>
      </div>
      <Link to="/dashboard" onClick={onNavigate} className={rowClass}>
        <LayoutGrid aria-hidden="true" size={16} className="text-muted" />Dashboard
      </Link>
      <Link to="/settings" onClick={onNavigate} className={rowClass}>
        <Settings aria-hidden="true" size={16} className="text-muted" />Settings
      </Link>
      <Link to="/login" className={cn(rowClass, 'text-bad hover:text-bad')}>
        <LogOut aria-hidden="true" size={16} />Log out
      </Link>
    </div>
  </aside>
);

export default Sidebar;
