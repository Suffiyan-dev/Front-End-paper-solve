import React from 'react';
import { useSubjects } from '../../hooks/useSubjects';
import type { SubjectInfo } from '../../lib/subjects';
import { Button } from '../ui/Button';

interface SubjectsGateProps {
  children: (subjects: SubjectInfo[]) => React.ReactNode;
  /** Say so, quietly, when the list is the built-in one because the server didn't answer. */
  showOffline?: boolean;
}

/** Shows the subject list's loading and failure states, and hands the loaded list to its child. */
const SubjectsGate: React.FC<SubjectsGateProps> = ({ children, showOffline = false }) => {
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
        <p className="text-md text-ink-2">The subject list didn’t load ({result.message}). Check that the PaperSolve server is running.</p>
        <Button variant="secondary" size="sm" onClick={result.retry}>Try again</Button>
      </div>
    );
  }
  if (result.subjects.length === 0) {
    return <p className="text-md text-muted">The server has no subjects yet.</p>;
  }
  return (
    <>
      {showOffline && result.offline && (
        <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-l-2 border-rule-2 pl-3" role="status">
          <p className="text-sm text-muted">The server didn’t answer, so this is the built-in subject list.</p>
          <button type="button" onClick={result.retry} className="inline-flex min-h-10 items-center text-sm text-ink underline decoration-field underline-offset-4 hover:decoration-ink">Check again</button>
        </div>
      )}
      {children(result.subjects)}
    </>
  );
};

export default SubjectsGate;
