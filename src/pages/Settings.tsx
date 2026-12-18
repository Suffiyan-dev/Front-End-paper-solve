import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  BookOpen,
  Palette,
  MessageSquare,
  AlertTriangle,
  LogOut,
  Trash2,
  Camera,
  Moon,
  Sun,
  Monitor,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import AppHeader from '../components/AppHeader';
import SubjectsGate from '../components/config/SubjectsGate';
import { choiceClass } from '../components/config/choice';
import { useToast } from '../components/ui/useToast';
import { boardsOf, levelsOf, subjectsOf } from '../lib/subjects';
import { useAppearance, type Appearance } from '../lib/theme';

type Category = 'account' | 'academic' | 'appearance' | 'chat' | 'account-actions';

function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-title font-medium text-ink">{title}</h2>
      <p className="mt-1 text-md text-muted">{sub}</p>
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-sm font-medium text-ink">{children}</p>;
}

const THEMES: { id: Appearance; label: string; note: string; icon: React.ElementType }[] = [
  { id: 'dark', label: 'Dark', note: 'Easy on the eyes at night', icon: Moon },
  { id: 'light', label: 'Light', note: 'For daylight and printing', icon: Sun },
  { id: 'system', label: 'Match my device', note: 'Follows your phone or laptop', icon: Monitor },
];

const Settings: React.FC = () => {
  const { addToast } = useToast();
  const [activeCategory, setActiveCategory] = useState<Category>('account');
  // PLACEHOLDER: the signed-in student's details, until accounts are connected
  const [account, setAccount] = useState({ name: '', email: '' });
  const [academic, setAcademic] = useState({ board: 'cambridge', level: 'o-level', subjects: ['physics'] });
  const { appearance, setAppearance } = useAppearance();
  const [chatPrefs, setChatPrefs] = useState({ saveHistory: true, formatting: 'detailed' });

  const notYet = (what: string) => addToast(`${what} will work once accounts are connected.`, 'info');

  const categories = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'academic', label: 'Academic', icon: BookOpen },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'chat', label: 'Answers', icon: MessageSquare },
    { id: 'account-actions', label: 'Danger zone', icon: AlertTriangle },
  ] as const;

  return (
    <div className="min-h-dvh bg-paper">
      <AppHeader />

      <div className="container grid gap-8 py-10 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] md:gap-12 lg:py-14">
        <aside>
          <h1 className="text-section font-medium text-ink">Settings</h1>
          <nav aria-label="Settings sections" className="-mx-1 mt-6 flex gap-1 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-col md:overflow-visible md:px-0">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    'flex min-h-11 shrink-0 items-center gap-3 rounded-pill border px-3 text-md motion-calm',
                    active ? 'border-rule-2 bg-paper-2 text-ink' : 'border-transparent text-muted hover:text-ink',
                  )}
                >
                  <Icon aria-hidden="true" size={18} className={active ? 'text-accent-text' : undefined} />
                  {cat.label}
                </button>
              );
            })}
          </nav>
          <Link to="/dashboard" className="mt-6 hidden text-sm text-muted underline decoration-rule-2 underline-offset-4 motion-calm hover:text-ink md:inline-block">
            Back to the dashboard
          </Link>
        </aside>

        <main className="min-w-0 max-w-3xl">
          {activeCategory === 'account' && (
            <section className="reveal">
              <Heading title="Account" sub="Your name and email, as they appear on your saved questions" />
              <Card className="flex flex-col gap-6">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="grid h-16 w-16 place-items-center rounded-full border border-rule-2 bg-paper-3 text-muted">
                      <User aria-hidden="true" size={28} />
                    </div>
                    <button type="button" onClick={() => notYet('Profile photos')} aria-label="Change profile photo"
                      className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border border-rule-2 bg-paper-2 text-ink motion-calm hover:border-muted">
                      <Camera aria-hidden="true" size={14} />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-md font-medium text-ink">Student profile</h3>
                    <p className="text-sm text-muted">Preview mode. Nothing here is saved yet.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Input label="Full name" value={account.name} autoComplete="name"
                    onChange={(e) => setAccount({ ...account, name: e.target.value })} placeholder="Your name" />
                  <Input label="Email address" type="email" value={account.email} autoComplete="email"
                    onChange={(e) => setAccount({ ...account, email: e.target.value })} placeholder="name@email.com" />
                </div>
                <Button className="w-fit" onClick={() => notYet('Saving your profile')}>Save changes</Button>
              </Card>
            </section>
          )}

          {activeCategory === 'academic' && (
            <section className="reveal">
              <Heading title="Academic" sub="Your usual board, level and subjects, so new questions start there" />
              <Card className="flex flex-col gap-8">
                <SubjectsGate>{(subjects) => (<>
                  <div>
                    <FieldLabel>Default board</FieldLabel>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {boardsOf(subjects).map(b => (
                        <button
                          key={b.id}
                          type="button"
                          disabled={b.available === 0}
                          aria-pressed={academic.board === b.id}
                          onClick={() => setAcademic({ ...academic, board: b.id, level: levelsOf(subjects, b.id).find(l => l.available > 0)?.id ?? '', subjects: [] })}
                          className={cn(choiceClass(academic.board === b.id, b.available === 0), 'justify-center px-3 text-md')}
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <FieldLabel>Default level</FieldLabel>
                    <div className="flex flex-wrap gap-2">
                      {levelsOf(subjects, academic.board).map(l => (
                        <button
                          key={l.id}
                          type="button"
                          disabled={l.available === 0}
                          aria-pressed={academic.level === l.id}
                          onClick={() => setAcademic({ ...academic, level: l.id, subjects: [] })}
                          className={cn(choiceClass(academic.level === l.id, l.available === 0), 'px-4 text-md')}
                        >
                          {l.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <FieldLabel>Your subjects</FieldLabel>
                    <div className="flex flex-wrap gap-2">
                      {subjectsOf(subjects, academic.board, academic.level).map(subject => (
                        <button
                          key={subject.slug}
                          type="button"
                          disabled={!subject.available}
                          aria-pressed={academic.subjects.includes(subject.slug)}
                          onClick={() => {
                            const s = subject.slug;
                            const newSubs = academic.subjects.includes(s)
                              ? academic.subjects.filter(sub => sub !== s)
                              : [...academic.subjects, s];
                            setAcademic({ ...academic, subjects: newSubs });
                          }}
                          className={cn(choiceClass(academic.subjects.includes(subject.slug), !subject.available), 'gap-2 px-3 text-md')}
                        >
                          {subject.name}
                          {!subject.available && <span className="text-sm text-muted">Coming soon</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                </>)}</SubjectsGate>
              </Card>
            </section>
          )}

          {activeCategory === 'appearance' && (
            <section className="reveal">
              <Heading title="Appearance" sub="Dark is the default, for studying late" />
              <div role="radiogroup" aria-label="Theme" className="grid gap-2 sm:grid-cols-3">
                {THEMES.map(({ id, label, note, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={appearance === id}
                    onClick={() => setAppearance(id)}
                    className={cn(choiceClass(appearance === id), 'flex-col items-start gap-2 p-4')}
                  >
                    <Icon aria-hidden="true" size={18} className={appearance === id ? 'text-accent-text' : 'text-muted'} />
                    <span className="text-md font-medium">{label}</span>
                    <span className="text-sm text-muted">{note}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeCategory === 'chat' && (
            <section className="reveal">
              <Heading title="Answers" sub="How answers are kept and how much they explain" />
              <Card className="flex flex-col gap-8">
                <label className="flex cursor-pointer items-start justify-between gap-6">
                  <span>
                    <span className="block text-md font-medium text-ink">Keep my question history</span>
                    <span className="block text-sm text-muted">Your past questions stay in the sidebar</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={chatPrefs.saveHistory}
                    onChange={(e) => setChatPrefs({ ...chatPrefs, saveHistory: e.target.checked })}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer"
                  />
                </label>

                <div>
                  <FieldLabel>How much explanation</FieldLabel>
                  <div role="radiogroup" aria-label="How much explanation" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {[
                      { id: 'concise', label: 'Just the answer' },
                      { id: 'detailed', label: 'Answer and marks' },
                      { id: 'exhaustive', label: 'Everything, step by step' },
                    ].map(fmt => (
                      <button
                        key={fmt.id}
                        type="button"
                        role="radio"
                        aria-checked={chatPrefs.formatting === fmt.id}
                        onClick={() => setChatPrefs({ ...chatPrefs, formatting: fmt.id })}
                        className={cn(choiceClass(chatPrefs.formatting === fmt.id), 'justify-center px-3 text-md')}
                      >
                        {fmt.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-muted">Saved on this device for now. The server doesn’t read it yet.</p>
                </div>
              </Card>
            </section>
          )}

          {activeCategory === 'account-actions' && (
            <section className="reveal">
              <Heading title="Danger zone" sub="Deleting can't be undone" />
              <div className="divide-y divide-rule rounded-card border border-rule bg-paper-2">
                <div className="flex flex-wrap items-center gap-3 p-4">
                  <LogOut aria-hidden="true" size={18} className="text-muted" />
                  <span className="flex-1 text-md text-ink">Log out of PaperSolve on this device</span>
                  <Link to="/login" className="inline-flex h-9 items-center rounded-pill border border-rule-2 px-3 text-sm text-ink motion-calm hover:border-muted">Log out</Link>
                </div>
                <div className="flex flex-wrap items-center gap-3 bg-bad-soft p-4">
                  <Trash2 aria-hidden="true" size={18} className="text-bad" />
                  <span className="flex-1 text-md text-ink">Delete your account and every saved question</span>
                  <Button variant="secondary" size="sm" className="border-bad text-bad" onClick={() => notYet('Deleting an account')}>Delete account</Button>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Settings;
