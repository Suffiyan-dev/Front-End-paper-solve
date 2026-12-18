import React from 'react';
import { cn } from '../../lib/utils';
import type { Group } from '../../lib/subjects';
import { choiceClass } from './choice';

interface BoardSelectorProps {
  boards: Group[];
  selectedBoard: string | null;
  onSelect: (id: string) => void;
}

const BoardSelector: React.FC<BoardSelectorProps> = ({ boards, selectedBoard, onSelect }) => (
  <div role="radiogroup" aria-label="Exam board" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
    {boards.map((board) => {
      const disabled = board.available === 0;
      const selected = selectedBoard === board.id;
      return (
        <button
          key={board.id}
          type="button"
          role="radio"
          aria-checked={selected}
          onClick={() => onSelect(board.id)}
          disabled={disabled}
          className={cn(choiceClass(selected, disabled), 'flex-col items-start gap-0.5 px-4 py-3')}
        >
          <span className="text-md font-medium">{board.name}</span>
          <span className="text-sm text-muted">
            {disabled ? 'Coming soon' : <><span className="measured">{board.available}</span> of <span className="measured">{board.total}</span> subjects ready</>}
          </span>
        </button>
      );
    })}
  </div>
);

export default BoardSelector;
