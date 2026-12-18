import React, { useCallback, useState } from 'react';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastProviderProps {
  children: React.ReactNode;
}

export const ToastContext = React.createContext<{
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}>({
  addToast: () => {},
  removeToast: () => {},
});

const ICONS = {
  success: <CheckCircle2 aria-hidden="true" size={18} className="shrink-0 text-ok" />,
  error: <AlertCircle aria-hidden="true" size={18} className="shrink-0 text-bad" />,
  info: <Info aria-hidden="true" size={18} className="shrink-0 text-muted" />,
};

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).slice(2, 11);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:left-auto sm:right-6 sm:bottom-6">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="reveal pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-card border border-rule-2 bg-paper-2 px-4 py-3"
          >
            {ICONS[toast.type]}
            <span className="flex-1 text-sm text-ink">{toast.message}</span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss"
              className="grid h-8 w-8 place-items-center rounded-pill text-muted motion-calm hover:bg-paper-3 hover:text-ink"
            >
              <X aria-hidden="true" size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
