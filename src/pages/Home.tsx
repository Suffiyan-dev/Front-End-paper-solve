import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Logo } from '../components/Logo';
import MarkedFigure from '../components/home/MarkedFigure';
import QuestionCard from '../components/chat/QuestionCard';
import AnswerCard from '../components/chat/AnswerCard';
import SubjectsGate from '../components/config/SubjectsGate';
import { Badge } from '../components/ui/Badge';
import { SAMPLE_ANSWER, SAMPLE_MARKS, SAMPLE_QUESTION } from '../components/home/sampleAnswer';
import { useReveal } from '../components/home/useReveal';
import type { SubjectInfo } from '../lib/subjects';

const primary = 'inline-flex h-12 items-center justify-center gap-2 rounded-pill border border-accent bg-accent px-6 text-md font-medium text-accent-ink motion-calm hover:bg-accent/90';
const secondary = 'inline-flex h-12 items-center justify-center gap-2 rounded-pill border border-rule-2 px-5 text-md font-medium text-ink motion-calm hover:border-muted hover:bg-paper-2';

const PARTS = [
  { title: 'Exam-ready answer', text: 'Written the way a full-marks script reads, line by line.' },
  { title: 'What earns the marks', text: 'Each marking point beside the mark it is worth.' },
  { title: 'Common mistakes', text: 'From examiner reports where they exist, otherwise general advice.' },
  { title: 'Diagram', text: 'Only when the question asks for one.' },
];

const STATUS: Record<string, { label: string; variant: 'scheme' | 'secondary' | 'outline' }> = {
  supported: { label: 'Ready', variant: 'scheme' },
  building: { label: 'Beta', variant: 'secondary' },
  planned: { label: 'Coming soon', variant: 'outline' },
};

interface Row { key: string; name: string; where: string; code: string; status: string; available: boolean }

/** Every subject of a board and level that answers today; one row for each board or level still to come. */
function rowsOf(subjects: SubjectInfo[]): Row[] {
  const openLevel = new Set(subjects.filter((s) => s.available).map((s) => `${s.board}/${s.level}`));
  const openBoard = new Set(subjects.filter((s) => s.available).map((s) => s.board));
  const rows: Row[] = [];
  const later = new Map<string, Row & { levels: string[] }>();
  for (const s of subjects) {
    if (openLevel.has(`${s.board}/${s.level}`)) {
      rows.push({ key: `${s.board}/${s.level}/${s.slug}`, name: s.name, where: `${s.board_name} ${s.level_name}`, code: s.code, status: s.status, available: s.available });
      continue;
    }
    // A board with nothing ready gets one row; an open board's closed level gets its own.
    const id = openBoard.has(s.board) ? `${s.board}/${s.level}` : s.board;
    const row = later.get(id) ?? { key: id, name: '', where: '', code: '', status: 'planned', available: false, levels: [] };
    if (!row.levels.includes(s.level_name)) row.levels.push(s.level_name);
    row.name = openBoard.has(s.board) ? `${s.board_name} ${s.level_name}` : s.board_name;
    row.where = openBoard.has(s.board) ? 'All subjects' : row.levels.join(' and ');
    later.set(id, row);
  }
  return [...rows, ...later.values()];
}

export default function Home() {
  useReveal();

  return (
    <div className="min-h-dvh bg-paper">
      <header className="border-b border-rule">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="PaperSolve home" className="rounded-pill"><Logo /></Link>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <a href="#marked" className="hidden h-10 items-center rounded-pill px-3 text-md text-muted motion-calm hover:text-ink md:inline-flex">How it’s marked</a>
            <a href="#subjects" className="hidden h-10 items-center rounded-pill px-3 text-md text-muted motion-calm hover:text-ink md:inline-flex">Subjects</a>
            <Link to="/login" className="inline-flex h-10 items-center whitespace-nowrap rounded-pill px-3 text-md text-muted motion-calm hover:text-ink">Log in</Link>
            <Link to="/dashboard" className="inline-flex h-10 items-center whitespace-nowrap rounded-pill border border-accent bg-accent px-4 text-md font-medium text-accent-ink motion-calm hover:bg-accent/90">
              <span className="sm:hidden">Solve</span><span className="hidden sm:inline">Solve a question</span>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero: the claim on the left, the lamp and the marked sheet on the right */}
        <section aria-labelledby="hero-title" className="container grid items-center gap-10 py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:py-16 lg:gap-16 lg:py-20">
          <div className="reveal min-w-0">
            <h1 id="hero-title" className="text-display font-medium text-ink">Answers written the way examiners mark</h1>
            <p className="lead mt-6 text-ink-2">Paste an O Level question and see what earns every mark.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dashboard" className={primary}>Solve a question <ArrowRight aria-hidden="true" size={18} /></Link>
              <a href="#marked" className={secondary}>See a marked answer</a>
            </div>
          </div>
          <div className="reveal min-w-0" style={{ '--i': 2 } as CSSProperties}>
            <MarkedFigure />
          </div>
        </section>

        {/* The product itself: one question, answered in its four parts */}
        <section id="marked" aria-labelledby="marked-title" className="border-t border-rule bg-paper-3 py-16 md:py-24">
          <div className="container grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div data-reveal className="min-w-0">
              <h2 id="marked-title" className="text-section font-medium text-ink">One question, marked in four parts</h2>
              <ol className="mt-8 flex flex-col divide-y divide-rule border-y border-rule">
                {PARTS.map((p, i) => (
                  <li key={p.title} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 py-4">
                    <span className="measured text-md text-muted" aria-hidden="true">{i + 1}</span>
                    <span>
                      <span className="block text-md font-medium text-ink">{p.title}</span>
                      <span className="block text-md text-ink-2">{p.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal className="flex min-w-0 flex-col gap-6">
              <QuestionCard text={SAMPLE_QUESTION} metadata={{ subject: 'Physics', level: 'O Level', marks: SAMPLE_MARKS }} />
              <AnswerCard response={SAMPLE_ANSWER} marks={SAMPLE_MARKS} showActions={false} />
              <p className="text-sm text-muted">An example to show the layout. Real answers name the past paper they matched, when one is found.</p>
            </div>
          </div>
        </section>

        {/* Honest scope: what answers today, straight from the server's subject list */}
        <section id="subjects" aria-labelledby="subjects-title" className="container py-16 md:py-24">
          <div data-reveal className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 id="subjects-title" className="text-section font-medium text-ink">What it answers today</h2>
              <p className="mt-4 text-md text-ink-2">Cambridge O Level Physics and Maths work today. Other subjects and boards are being built and say so.</p>
            </div>
            <SubjectsGate>
              {(subjects) => (
                <table className="w-full border-collapse text-left">
                  <caption className="visually-hidden">Subjects and whether PaperSolve answers them</caption>
                  <thead>
                    <tr className="border-b-2 border-rule-2 text-sm text-muted">
                      <th scope="col" className="py-3 pr-4 font-medium">Subject</th>
                      <th scope="col" className="hidden py-3 pr-4 font-medium sm:table-cell">Board and level</th>
                      <th scope="col" className="py-3 pr-4 text-right font-medium">Code</th>
                      <th scope="col" className="py-3 text-right font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rowsOf(subjects).map((r) => {
                      const st = STATUS[r.status] ?? STATUS.planned;
                      return (
                        <tr key={r.key} className="border-b border-rule">
                          <th scope="row" className={`py-4 pr-4 text-md font-normal ${r.available ? 'text-ink' : 'text-muted'}`}>
                            {r.name}
                            <span className="block text-sm text-muted sm:hidden">{r.where}</span>
                          </th>
                          <td className="hidden py-4 pr-4 text-md text-muted sm:table-cell">{r.where}</td>
                          <td className="measured py-4 pr-4 text-right text-md text-muted">{r.code}</td>
                          <td className="py-4 text-right"><Badge variant={st.variant}>{st.label}</Badge></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </SubjectsGate>
          </div>
        </section>

        {/* For parents and teachers: what it is and what it isn't */}
        <section aria-labelledby="adults-title" className="border-t border-rule py-16 md:py-24">
          <div data-reveal className="container grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <h2 id="adults-title" className="text-section font-medium text-ink">For parents and teachers</h2>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <div className="border-t-2 border-rule-2 pt-4">
                <dt className="text-md font-medium text-ink">What it is</dt>
                <dd className="mt-2 text-md text-ink-2">A practice tool. It shows how an answer is built for the marks, so students learn the pattern, not just the result.</dd>
              </div>
              <div className="border-t-2 border-rule-2 pt-4">
                <dt className="text-md font-medium text-ink">What it isn’t</dt>
                <dd className="mt-2 text-md text-ink-2">A teacher. Answers can be wrong. Each one says how closely it matched past papers, and it can’t see a figure unless the student describes it.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section aria-labelledby="close-title" className="border-t border-rule bg-paper-2">
          <div data-reveal className="container flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
            <h2 id="close-title" className="text-title font-medium text-ink">Have a past paper open? Try a question from it.</h2>
            <Link to="/dashboard" className={primary}>Solve a question <ArrowRight aria-hidden="true" size={18} /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-md text-muted">
            <Link to="/login" className="hover:text-ink">Log in</Link>
            <Link to="/signup" className="hover:text-ink">Create an account</Link>
            <Link to="/settings" className="hover:text-ink">Settings</Link>
            {/* PLACEHOLDER: a real contact address */}
            <span>Contact: add your email here</span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
