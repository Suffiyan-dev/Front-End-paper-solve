import React from 'react';
import SubjectsGate from '../config/SubjectsGate';

interface QuickStartProps {
  onShortcutClick: (subject: string) => void;
}

// One shortcut per subject, in one colour: what's ready is a button, what isn't says when.
const QuickStart: React.FC<QuickStartProps> = ({ onShortcutClick }) => (
  <section aria-labelledby="quick-start">
    <h2 id="quick-start" className="text-md font-medium text-ink">Start in a subject</h2>
    <div className="mt-3">
      <SubjectsGate>
        {(subjects) => (
          <ul className="flex flex-col divide-y divide-rule border-y border-rule">
            {subjects.map((subject) => (
              <li key={subject.slug}>
                {subject.available ? (
                  <button
                    type="button"
                    onClick={() => onShortcutClick(subject.slug)}
                    className="flex min-h-12 w-full items-center justify-between gap-3 py-2 text-left text-md text-ink motion-calm hover:text-accent-text"
                  >
                    <span>{subject.name}</span>
                    <span className="measured text-sm text-muted">{subject.code}</span>
                  </button>
                ) : (
                  <p className="flex min-h-12 items-center justify-between gap-3 py-2 text-md text-muted">
                    <span>{subject.name}</span>
                    <span className="text-sm">Coming soon</span>
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </SubjectsGate>
    </div>
  </section>
);

export default QuickStart;
