import React from 'react';
import { cn } from '../../lib/utils';
import type { SubjectInfo } from '../../lib/subjects';
import { choiceClass } from './choice';

interface SubjectSelectorProps {
  subjects: SubjectInfo[];
  selectedSubject: string | null;
  onSelect: (slug: string) => void;
}

const NOTES: Record<string, string> = {
  planned: 'Coming soon',
  building: 'Beta, still being measured',
};

// Ready subjects first; the rest stay visible but can't be picked, so nobody thinks they work.
const SubjectSelector: React.FC<SubjectSelectorProps> = ({ subjects, selectedSubject, onSelect }) => (
  <div role="radiogroup" aria-label="Subject" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
    {subjects.map((subject) => {
      const note = NOTES[subject.status] ?? (subject.available ? null : 'Coming soon');
      const selected = selectedSubject === subject.slug;
      return (
        <button
          key={subject.slug}
          type="button"
          role="radio"
          aria-checked={selected}
          onClick={() => onSelect(subject.slug)}
          disabled={!subject.available}
          title={subject.available ? undefined : 'Not available yet'}
          className={cn(choiceClass(selected, !subject.available), 'justify-between gap-3 px-4 py-2.5')}
        >
          <span className="flex min-w-0 flex-col">
            <span className="text-md font-medium">{subject.name}</span>
            {note && <span className="text-sm text-muted">{note}</span>}
          </span>
          <span className="measured shrink-0 text-sm text-muted">{subject.code}</span>
        </button>
      );
    })}
  </div>
);

export default SubjectSelector;
