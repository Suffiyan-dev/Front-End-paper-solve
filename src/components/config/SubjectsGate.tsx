import React from 'react';
import { useSubjects } from '../../hooks/useSubjects';
import type { SubjectInfo } from '../../lib/subjects';
import { Button } from '../ui/Button';

interface SubjectsGateProps {
  children: (subjects: SubjectInfo[]) => React.ReactNode;
}

/** Shows the subject list's loading and failure states, and hands the loaded list to its child. */
const SubjectsGate: React.FC<SubjectsGateProps> = ({ children }) => {
  const result = useSubjects();
  if (result.status === 'loading') {
    return (
      <div role="status" className="flex flex-col gap-2" aria-label="Loading subjects">
        <div className="h-11 w-full rounded-pill bg-paper-3" />
        <div className="h-11 w-2/3 rounded-pill bg-paper-3" />
        <span className="visually-hidden">Loading subjects…</span>
      </div>
    );
  }
  if (result.status === 'error') {
    return (
      <div className="flex flex-col items-start gap-3 rounded-pill border border-rule bg-paper-3 p-4" role="alert">
        <p className="text-md text-ink-2">The subject list didn't load ({result.message}). Check that the PaperSolve server is running.</p>
        <Button variant="secondary" size="sm" onClick={result.retry}>Try again</Button>
      </div>
    );
  }
  if (result.subjects.length === 0) {
    return <p className="text-md text-muted">The server has no subjects yet.</p>;
  }
  return <>{children(result.subjects)}</>;
};

export default SubjectsGate;
