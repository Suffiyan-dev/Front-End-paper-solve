import React from 'react';
import { PanelLeftOpen, SlidersHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ContextBarProps {
  board: string;
  level: string;
  subject: string;
  marks: number;
  onEditConfig?: () => void;
  editing?: boolean;
  sidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

/** What every question in this session is asked with: the subject and the marks, and the way to change them. */
const ContextBar: React.FC<ContextBarProps> = ({ board, level, subject, marks, onEditConfig, editing, sidebarOpen, onToggleSidebar }) => (
  <header className="flex h-14 shrink-0 items-center gap-2 border-b border-rule bg-paper px-2 sm:px-4">
    {onToggleSidebar && (
      <button type="button" onClick={onToggleSidebar} aria-label="Open sidebar"
        className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-pill text-muted motion-calm hover:bg-paper-2 hover:text-ink', sidebarOpen && 'lg:hidden')}>
        <PanelLeftOpen aria-hidden="true" size={18} />
      </button>
    )}

    <p className="min-w-0 flex-1 truncate text-md text-ink">
      {[board, level].filter(Boolean).join(' ')}
      {subject && <span className="text-ink-2">{board || level ? ', ' : ''}{subject}</span>}
    </p>

    {onEditConfig && (
      <button
        type="button"
        onClick={onEditConfig}
        aria-expanded={editing}
        className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-pill border border-field px-3 text-sm text-ink motion-calm hover:border-muted hover:bg-paper-2"
      >
        <SlidersHorizontal aria-hidden="true" size={16} className="text-muted" />
        <span className="measured text-accent-text">{marks}</span>
        <span className="hidden sm:inline">{marks === 1 ? 'mark' : 'marks'}</span>
        <span className="visually-hidden">, change subject or marks</span>
      </button>
    )}
  </header>
);

export default ContextBar;
