import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface ActivityItem {
  id: string;
  title: string;
  subject: string;
  time: string;
  type: 'recent' | 'continue';
}

// PLACEHOLDER: example activity until saved questions come from the backend.
const MOCK_ACTIVITY: ActivityItem[] = [
  { id: '1', title: "Newton's second law", subject: 'Physics', time: '2 hours ago', type: 'recent' },
  { id: '2', title: 'Measuring the resistance of a wire', subject: 'Physics', time: 'Yesterday', type: 'continue' },
  { id: '3', title: 'Quadratic equations', subject: 'Maths', time: '3 days ago', type: 'recent' },
];

function Row({ item, note }: { item: ActivityItem; note: string }) {
  return (
    <li>
      <Link to="/workspace" className="group flex min-h-14 items-center justify-between gap-3 py-2 motion-calm">
        <span className="min-w-0">
          <span className="block truncate text-md text-ink group-hover:underline group-hover:decoration-field group-hover:underline-offset-4">{item.title}</span>
          <span className="block truncate text-sm text-muted">{item.subject}, {note}</span>
        </span>
        <ChevronRight aria-hidden="true" size={16} className="shrink-0 text-muted" />
      </Link>
    </li>
  );
}

const RecentActivity: React.FC = () => (
  <div className="flex flex-col gap-8">
    <section aria-labelledby="continue-studying">
      <h2 id="continue-studying" className="text-md font-medium text-ink">Continue where you stopped</h2>
      <ul className="mt-3 divide-y divide-rule border-y border-rule">
        {MOCK_ACTIVITY.filter(a => a.type === 'continue').map(item => <Row key={item.id} item={item} note={item.time} />)}
      </ul>
    </section>
    <section aria-labelledby="recent-solves">
      <h2 id="recent-solves" className="text-md font-medium text-ink">Recent questions</h2>
      <ul className="mt-3 divide-y divide-rule border-y border-rule">
        {MOCK_ACTIVITY.filter(a => a.type === 'recent').map(item => <Row key={item.id} item={item} note={item.time} />)}
      </ul>
      <p className="mt-3 text-sm text-muted">Examples. Your own history appears here once saving is connected.</p>
    </section>
  </div>
);

export default RecentActivity;
