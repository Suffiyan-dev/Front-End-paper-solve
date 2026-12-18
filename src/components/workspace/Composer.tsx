import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Send, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ComposerProps {
  onSend: (text: string, image?: File) => void;
  placeholder?: string;
  /** Text to put back in the box, for "Edit the question". A new nonce puts it in again. */
  seed?: { text: string; nonce: number };
  disabled?: boolean;
}

const Composer: React.FC<ComposerProps> = ({ onSend, placeholder = 'Question and its marks, like [3]', seed, disabled }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const picker = useRef<HTMLInputElement>(null);

  const fit = () => {
    const el = box.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  };

  useEffect(() => {
    if (!seed) return;
    setText(seed.text);
    requestAnimationFrame(() => { fit(); box.current?.focus(); });
  }, [seed]);

  const canSend = (text.trim() || image) && !disabled;

  const handleSend = () => {
    if (!canSend) return;
    onSend(text.trim(), image ?? undefined);
    setText('');
    setImage(null);
    requestAnimationFrame(fit);
  };

  return (
    <div className="shrink-0 border-t border-rule bg-paper px-3 pb-3 pt-3 sm:px-6 sm:pb-5">
      <div className="mx-auto w-full max-w-3xl">
        {image && (
          <div className="mb-2 inline-flex max-w-full items-center gap-2 rounded-pill border border-rule-2 bg-paper-2 py-1 pl-3 pr-1 text-sm text-ink-2">
            <ImageIcon aria-hidden="true" size={14} className="shrink-0 text-muted" />
            <span className="truncate">{image.name}</span>
            <button type="button" onClick={() => setImage(null)} aria-label="Remove the photo"
              className="grid h-8 w-8 place-items-center rounded-pill text-muted motion-calm hover:bg-paper-3 hover:text-ink">
              <X aria-hidden="true" size={14} />
            </button>
          </div>
        )}
        <div className="flex items-end gap-2 rounded-card border border-field bg-paper-2 p-1.5 motion-calm has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-focus focus-within:border-accent-text">
          <button
            type="button"
            onClick={() => picker.current?.click()}
            aria-label="Add a photo of the question"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-pill text-muted motion-calm hover:bg-paper-3 hover:text-ink"
          >
            <ImageIcon aria-hidden="true" size={20} />
          </button>
          <input ref={picker} type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f && f.type.startsWith('image/')) setImage(f); e.target.value = ''; }} />

          <label htmlFor="composer-question" className="visually-hidden">Your question</label>
          <textarea
            id="composer-question"
            ref={box}
            value={text}
            onChange={(e) => { setText(e.target.value); fit(); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            maxLength={3000}
            placeholder={placeholder}
            rows={1}
            className="max-h-52 min-h-11 flex-1 resize-none bg-transparent px-1 py-2.5 text-md leading-relaxed text-ink outline-none placeholder:text-muted"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Send question"
            className={cn(
              'grid h-11 w-11 shrink-0 place-items-center rounded-pill border motion-calm',
              canSend ? 'border-accent bg-accent text-accent-ink hover:bg-accent/90' : 'border-rule bg-paper-3 text-muted',
            )}
          >
            <Send aria-hidden="true" size={18} />
          </button>
        </div>
        <p className="mt-2 hidden text-sm text-muted sm:block">Enter sends. Shift and Enter starts a new line.</p>
      </div>
    </div>
  );
};

export default Composer;
