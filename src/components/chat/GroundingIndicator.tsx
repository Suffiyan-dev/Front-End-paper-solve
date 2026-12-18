import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { EvidenceStrength } from '../../lib/ask';
import { Badge } from '../ui/Badge';
import { cn } from '../../lib/utils';

interface GroundingIndicatorProps {
  /** How many past-paper passages the answer was checked against. */
  count: number;
  strength?: EvidenceStrength;
  note?: string;
  /** The past paper the mark scheme came from, when one matched. */
  schemeSource?: string;
}

const LABEL: Record<EvidenceStrength, string> = {
  strong: 'Close match to past papers',
  partial: 'Partial match to past papers',
  weak: 'No close past-paper match',
};

/** How sure the answer is: the evidence strength first, its sources on request. */
const GroundingIndicator: React.FC<GroundingIndicatorProps> = ({ count, strength = 'partial', note, schemeSource }) => {
  const [isOpen, setIsOpen] = useState(false);
  const panel = useId();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant={strength === 'weak' ? 'warn' : 'scheme'}>{LABEL[strength]}</Badge>
        {count > 0 && (
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls={panel}
            className="inline-flex min-h-11 items-center gap-1 text-sm text-muted motion-calm hover:text-ink"
          >
            {isOpen ? 'Hide sources' : `Checked against ${count} past-paper ${count === 1 ? 'passage' : 'passages'}`}
            <ChevronDown aria-hidden="true" size={16} className={cn('motion-calm', isOpen && 'rotate-180')} />
          </button>
        )}
      </div>
      {note && <p className="max-w-prose text-sm text-muted">{note}</p>}
      {isOpen && (
        <div id={panel} className="reveal rounded-pill border border-rule bg-paper-3 p-3 text-sm text-ink-2">
          {schemeSource ? <>Mark scheme matched: <span className="measured">{schemeSource}</span></> : 'No single mark scheme matched; the passages were used for wording only.'}
        </div>
      )}
    </div>
  );
};

export default GroundingIndicator;
