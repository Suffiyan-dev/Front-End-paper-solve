import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Logo } from '../Logo';

interface AuthLayoutProps {
  headline: string;
  sub: string;
  children: React.ReactNode;
}

// A real piece of the product beside the form: three marking points, ticked in the examiner's margin.
const SAMPLE = [
  { kind: 'Method mark', text: 'R = R₁ + R₂ + R₃' },
  { kind: 'Method mark', text: 'R = 10 + 20 + 5' },
  { kind: 'Answer mark', text: '35 Ω, with the unit' },
];

/** The sign-in pages: the form on the right, what PaperSolve does on the left (desktop only). */
const AuthLayout: React.FC<AuthLayoutProps> = ({ headline, sub, children }) => (
  <div className="flex min-h-dvh bg-paper">
    <div className="hidden w-1/2 flex-col justify-between border-r border-rule bg-paper-3 p-12 lg:flex">
      <Link to="/" aria-label="PaperSolve home" className="w-fit rounded-pill"><Logo /></Link>

      <div className="max-w-lg">
        <p className="text-display-s font-medium leading-tight text-ink">{headline}</p>
        <p className="lead mt-5 text-ink-2">{sub}</p>

        <ol aria-label="Example marking points" className="mt-10 divide-y divide-rule border-y border-rule">
          {SAMPLE.map((p) => (
            <li key={p.text} className="grid grid-cols-[minmax(0,1fr)_4rem] items-center">
              <span className="flex flex-col gap-0.5 py-3">
                <span className="text-sm text-cool-text">{p.kind}</span>
                <span className="measured text-md text-ink">{p.text}</span>
              </span>
              <span className="flex items-center justify-end gap-2 self-stretch border-l border-cool/40">
                <Check aria-hidden="true" size={16} strokeWidth={2.25} className="text-cool-text" />
                <span className="measured text-cool-text">1</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <p className="text-sm text-muted">PaperSolve answers Cambridge O Level Physics and Maths today.</p>
    </div>

    <div className="flex w-full items-center justify-center px-4 py-10 sm:px-12 lg:w-1/2">
      <div className="w-full max-w-md">{children}</div>
    </div>
  </div>
);

export default AuthLayout;
