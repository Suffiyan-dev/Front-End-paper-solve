import React, { useEffect, useRef, useState } from 'react';
import { boardsOf, levelsOf, subjectsOf, type SubjectInfo } from '../../lib/subjects';
import { MarksSelector } from '../ui/MarksSelector';
import BoardSelector from './BoardSelector';
import LevelSelector from './LevelSelector';
import SubjectSelector from './SubjectSelector';
import SubjectsGate from './SubjectsGate';

interface ExamConfiguratorProps {
  /** Called with the full choice whenever board, level, subject and marks are all set. */
  onConfigComplete: (config: { board: string, level: string, subject: string, marks: number }) => void;
  /** Called when a change leaves the choice incomplete again. */
  onIncomplete?: () => void;
  /** A subject slug to jump to, from a Quick Start shortcut. */
  preset?: string | null;
}

function Step({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="reveal grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 gap-y-3">
      <span className="measured pt-0.5 text-md text-muted" aria-hidden="true">{n}</span>
      <p className="text-md font-medium text-ink">{label}</p>
      <div className="col-start-2">{children}</div>
    </div>
  );
}

/** The only choice there is, picked for the student, so the common case is one tap shorter. */
const only = <T extends { id: string; available: number }>(groups: T[]) => {
  const open = groups.filter((g) => g.available > 0);
  return open.length === 1 ? open[0].id : null;
};

const ExamConfiguratorBody: React.FC<ExamConfiguratorProps & { subjects: SubjectInfo[] }> = ({ onConfigComplete, onIncomplete, preset, subjects }) => {
  const [config, setConfig] = useState(() => {
    const board = only(boardsOf(subjects));
    const level = board ? only(levelsOf(subjects, board)) : null;
    return { board: board as string | null, level: level as string | null, subject: null as string | null, marks: 5 };
  });

  const updateConfig = (key: keyof typeof config, value: string | number | null) => {
    setConfig(prev => {
      const next = { ...prev, [key]: value };

      // Progressive Reset Logic
      if (key === 'board') {
        next.level = only(levelsOf(subjects, value as string));
        next.subject = null;
      } else if (key === 'level') {
        next.subject = null;
      }

      return next;
    });
  };

  // A Quick Start shortcut sets board, level and subject in one go.
  useEffect(() => {
    const s = subjects.find((x) => x.slug === preset && x.available);
    if (s) setConfig((prev) => ({ ...prev, board: s.board, level: s.level, subject: s.slug }));
  }, [preset, subjects]);

  // The parent always holds the current complete choice, so one Solve button is enough.
  const report = useRef({ onConfigComplete, onIncomplete });
  report.current = { onConfigComplete, onIncomplete };
  useEffect(() => {
    if (config.board && config.level && config.subject) {
      report.current.onConfigComplete({ board: config.board, level: config.level, subject: config.subject, marks: config.marks });
    } else {
      report.current.onIncomplete?.();
    }
  }, [config]);

  const boards = boardsOf(subjects);
  const levels = levelsOf(subjects, config.board);
  let n = 1;

  return (
    <div className="flex flex-col gap-8">
      {boards.length > 1 && (
        <Step n={n++} label="Exam board">
          <BoardSelector boards={boards} selectedBoard={config.board} onSelect={(id) => updateConfig('board', id)} />
        </Step>
      )}

      {config.board && levels.length > 1 && (
        <Step n={n++} label="Level">
          <LevelSelector levels={levels} selectedLevel={config.level} onSelect={(l) => updateConfig('level', l)} />
        </Step>
      )}

      {config.level && (
        <Step n={n++} label={boards.length > 1 || levels.length > 1 ? 'Subject' : `Subject, ${boards[0]?.name ?? ''} ${levels[0]?.name ?? ''}`}>
          <SubjectSelector
            subjects={subjectsOf(subjects, config.board, config.level)}
            selectedSubject={config.subject}
            onSelect={(s) => updateConfig('subject', s)}
          />
        </Step>
      )}

      {config.subject && (
        <Step n={n++} label="How many marks is it worth?">
          <div className="max-w-md">
            <MarksSelector value={config.marks} onChange={(m) => updateConfig('marks', m)} />
          </div>
        </Step>
      )}
    </div>
  );
};

const ExamConfigurator: React.FC<ExamConfiguratorProps> = (props) => (
  <SubjectsGate>{(subjects) => <ExamConfiguratorBody {...props} subjects={subjects} />}</SubjectsGate>
);

export default ExamConfigurator;
