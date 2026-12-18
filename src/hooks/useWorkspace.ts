import { useState } from 'react';

// The sidebar starts open on a desk-sized screen and closed on a phone, where it would cover the page.
const wide = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 64rem)').matches;

export const useWorkspace = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(wide);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [currentInput, setCurrentInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((open) => !open);
  /** On a phone, choosing something in the drawer closes it. */
  const closeOnNarrow = () => { if (!wide()) setIsSidebarOpen(false); };

  return {
    isSidebarOpen,
    setIsSidebarOpen,
    toggleSidebar,
    closeOnNarrow,
    activeConversationId,
    setActiveConversationId,
    currentInput,
    setCurrentInput,
    isUploading,
    setIsUploading,
  };
};
