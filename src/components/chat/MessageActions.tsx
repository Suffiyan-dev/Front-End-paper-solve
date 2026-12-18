import React from 'react';
import { Copy, RotateCcw, Sparkles, MessageCircle, Save, Flag } from 'lucide-react';
import { Button } from '../ui/Button';

interface MessageActionsProps {
  onCopy?: () => void;
  onRegenerate?: () => void;
  /** Called with the label of an action the backend can't do yet. */
  onUnavailable?: (label: string) => void;
}

// Copy and Ask again work now. The rest wait for the backend and say so instead of doing nothing.
const MessageActions: React.FC<MessageActionsProps> = ({ onCopy, onRegenerate, onUnavailable }) => {
  const actions = [
    { icon: Copy, label: 'Copy answer', run: onCopy },
    { icon: RotateCcw, label: 'Ask again', run: onRegenerate },
    { icon: Sparkles, label: 'Simplify', run: undefined },
    { icon: MessageCircle, label: 'Explain further', run: undefined },
    { icon: Save, label: 'Save', run: undefined },
    { icon: Flag, label: 'Report a mistake', run: undefined },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map(({ icon: Icon, label, run }) => (
        <Button
          key={label}
          type="button"
          variant={run ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => (run ? run() : onUnavailable?.(label))}
        >
          <Icon aria-hidden="true" size={16} />
          {label}
        </Button>
      ))}
    </div>
  );
};

export default MessageActions;
