import React from 'react';
import { cn } from '../../lib/utils';
import type { Group } from '../../lib/subjects';
import { choiceClass } from './choice';

interface LevelSelectorProps {
  levels: Group[];
  selectedLevel: string | null;
  onSelect: (level: string) => void;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({ levels, selectedLevel, onSelect }) => (
  <div role="radiogroup" aria-label="Level" className="flex flex-wrap gap-2">
    {levels.map((level) => {
      const disabled = level.available === 0;
      const selected = selectedLevel === level.id;
      return (
        <button
          key={level.id}
          type="button"
          role="radio"
          aria-checked={selected}
          onClick={() => onSelect(level.id)}
          disabled={disabled}
          className={cn(choiceClass(selected, disabled), 'gap-2 px-4 text-md')}
        >
          {level.name}
          {disabled && <span className="text-sm text-muted">Coming soon</span>}
        </button>
      );
    })}
  </div>
);

export default LevelSelector;
