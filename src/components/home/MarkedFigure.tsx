import { useEffect, useRef, useState } from 'react';
// The Hairline engine (MIT, @lucasmarkes/hairline, unchanged) and the "marked" figure, loaded as source:
// the engine is written as a script that defines HL, and the figure calls hairline({...}) to hand itself over.
import kernelSource from './figure/kernel.js?raw';
import figureSource from './figure/marked.js?raw';

interface Figure {
  name: string;
  means: string;
  range: [number, number, number];
  tour: ([number, number] | null)[] | null;
  mount: (ctx: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string | null } }, value: number) => { set: (v: number) => void; destroy: () => void };
}

interface Kernel {
  inject: (root: Document) => void;
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
  tour: (stage: HTMLElement, stops: ([number, number] | null)[], onStop: (i: number) => void) => { stop: () => void };
  reducedMotion: () => boolean;
}

function load(): { HL: Kernel; figure: Figure } {
  const HL = new Function(`${kernelSource}\nreturn HL;`)() as Kernel;
  let figure: Figure | null = null;
  new Function('HL', 'hairline', figureSource)(HL, (f: Figure) => { figure = f; });
  if (!figure) throw new Error('The marked figure did not register');
  return { HL, figure };
}

/** "marks 2/3" from the figure, as the hero says it. */
function caption(read: string | null, total: number) {
  const m = /marks (\d+)\/(\d+)/.exec(read ?? '');
  return m ? { earned: Number(m[1]), total: Number(m[2]) } : { earned: 0, total };
}

/**
 * The hero's figure: an answer sheet under a desk lamp. Moving the pointer (or a finger) moves the lamp;
 * each answer it lights earns its mark in the margin. It plays one lap by itself when it first comes into
 * view, unless the reader asked for less motion, and gives way to a real hand at once.
 */
export default function MarkedFigure() {
  const stage = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState({ earned: 0, total: 3 });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let handle: ReturnType<Figure['mount']> | null = null;
    let lap: { stop: () => void } | null = null;
    let observer: IntersectionObserver | null = null;
    try {
      const { HL, figure } = load();
      const total = figure.range[1];
      HL.inject(document);
      el.setAttribute('data-hairline', figure.name);
      const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, el);
      let text: string | null = null;
      const read = {
        get textContent() { return text; },
        set textContent(v: string | null) { text = v; setMarks(caption(v, total)); },
      };
      handle = figure.mount({ stage: el, svg, read }, total);
      if (!HL.reducedMotion() && figure.tour) {
        observer = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          lap = HL.tour(el, figure.tour!, () => {});
        }, { threshold: 0.6 });
        observer.observe(el);
      }
    } catch {
      setFailed(true);
    }
    return () => {
      observer?.disconnect();
      lap?.stop();
      handle?.destroy();
      el.replaceChildren();
    };
  }, []);

  if (failed) return null;

  return (
    <figure className="flex w-full flex-col gap-3">
      <div
        ref={stage}
        role="img"
        aria-label="An answer sheet under a desk lamp. Wherever the light lands, that answer earns its mark in the margin."
        className="w-full cursor-crosshair"
      />
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-rule pt-3">
        <span className="text-sm text-muted">Move the lamp across the answers. On a phone, drag across the sheet.</span>
        <span className="measured text-md text-cool-text" aria-live="polite">
          {marks.earned} / {marks.total} marks
        </span>
      </figcaption>
    </figure>
  );
}
