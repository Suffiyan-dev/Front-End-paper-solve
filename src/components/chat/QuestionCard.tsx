import React from 'react';

interface QuestionCardProps {
  text: string;
  metadata: {
    subject: string;
    level: string;
    marks: number;
  };
  /** A photo the question came from, shown small above the text. */
  imageUrl?: string;
}

// The student's own question: amber, because it is theirs. The marks sit where the paper prints them.
const QuestionCard: React.FC<QuestionCardProps> = ({ text, metadata, imageUrl }) => (
  <section aria-label="Your question" className="reveal w-full border-l-2 border-accent pl-4 sm:pl-5">
    <div className="flex items-baseline justify-between gap-4">
      <p className="text-sm text-muted">
        Your question{metadata.subject ? <>, {metadata.level} {metadata.subject}</> : null}
      </p>
      <p className="measured shrink-0 text-sm text-accent-text">[{metadata.marks}]</p>
    </div>
    {imageUrl && (
      <img src={imageUrl} alt="The photo of your question" loading="lazy" decoding="async" width={320} height={180}
        className="mt-3 aspect-video w-full max-w-xs rounded-card border border-rule object-cover" />
    )}
    <p className="mt-2 whitespace-pre-wrap text-reading leading-relaxed text-ink">{text}</p>
  </section>
);

export default QuestionCard;
