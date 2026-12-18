import React from 'react';

interface ExamplePrompt {
  text: string;
  marks: number;
}

const EXAMPLE_PROMPTS: ExamplePrompt[] = [
  { text: "Explain Newton's second law", marks: 3 },
  { text: 'Calculate the resistance of a circuit', marks: 5 },
  { text: 'Define electromagnetic induction', marks: 2 },
];

interface EmptyStateProps {
  onPromptClick: (prompt: string) => void;
  subject?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onPromptClick, subject }) => (
  <div className="reveal mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-10">
    <h1 className="text-display-s font-medium text-ink">Paste a past-paper question</h1>
    <p className="lead mt-4 text-ink-2">
      Put its marks at the end, like <span className="measured text-accent-text">[3]</span>, or set them above.
      {subject ? <> You're asking in {subject}.</> : null}
    </p>

    <ul className="mt-10 flex flex-col divide-y divide-rule border-y border-rule">
      {EXAMPLE_PROMPTS.map((prompt) => (
        <li key={prompt.text}>
          <button
            type="button"
            onClick={() => onPromptClick(`${prompt.text}. [${prompt.marks}]`)}
            className="flex min-h-14 w-full items-center justify-between gap-4 px-1 py-3 text-left text-md text-ink-2 motion-calm hover:text-ink"
          >
            <span>{prompt.text}</span>
            <span className="measured shrink-0 text-sm text-muted">[{prompt.marks}]</span>
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export default EmptyState;
