import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import Sidebar from './Sidebar';
import ChatContainer from './ChatContainer';
import { useWorkspace } from '../../hooks/useWorkspace';

const WorkspaceLayout: React.FC = () => {
  const { isSidebarOpen, toggleSidebar, closeOnNarrow } = useWorkspace();
  // New question clears the page: the chat remounts with a fresh key.
  const [session, setSession] = useState(0);

  return (
    <div className="relative flex h-dvh w-full overflow-hidden bg-paper text-ink">
      <div
        aria-hidden="true"
        onClick={toggleSidebar}
        className={cn(
          'fixed inset-0 z-30 bg-scrim motion-calm lg:hidden',
          isSidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        onNewQuestion={() => { setSession((n) => n + 1); closeOnNarrow(); }}
        onNavigate={closeOnNarrow}
      />

      <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <ChatContainer key={session} sidebarOpen={isSidebarOpen} onToggleSidebar={toggleSidebar} />
      </main>
    </div>
  );
};

export default WorkspaceLayout;
