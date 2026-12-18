import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image, Send, Type } from 'lucide-react';
import { Button } from '../components/ui/Button';
import ExamConfigurator from '../components/config/ExamConfigurator';
import ImageUploader from '../components/config/ImageUploader';
import QuickStart from '../components/dashboard/QuickStart';
import RecentActivity from '../components/dashboard/RecentActivity';
import AppHeader from '../components/AppHeader';
import type { SessionConfig, WorkspaceLaunch } from '../types/workspace';
import { marksInText } from '../constants/exam';

export default function Dashboard() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [uploadMode, setUploadMode] = useState(false);
  const [config, setConfig] = useState<SessionConfig | null>(null);
  const [preset, setPreset] = useState<string | null>(null);

  // The configurator reports every complete choice here; Solve sends it with the question.
  const handleSolve = (next: SessionConfig) => {
    setConfig(next);
  };

  const launch = (state: WorkspaceLaunch) => navigate('/workspace', { state });

  const handleImageSolve = async (image: File, instructions: string) => {
    if (!config) return;
    launch({ image, instructions, config });
  };

  const handleQuickStart = (subject: string) => {
    setPreset(subject);
    document.getElementById('new-question')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const ready = Boolean(config && question.trim());

  return (
    <div className="min-h-dvh bg-paper">
      <AppHeader />

      <main className="container grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16 lg:py-14">
        <section aria-labelledby="new-question" className="min-w-0">
          <h1 id="new-question" className="text-section font-medium text-ink">New question</h1>
          <p className="lead mt-3 text-ink-2">Choose the subject and marks, then paste the question.</p>

          <form
            className="mt-10 flex flex-col gap-10"
            onSubmit={(e) => {
              e.preventDefault();
              if (ready && config) launch({ question: question.trim(), config });
            }}
          >
            <ExamConfigurator onConfigComplete={handleSolve} onIncomplete={() => setConfig(null)} preset={preset} marksFromQuestion={marksInText(question.trim())} />

            <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 gap-y-3">
              <span className="measured pt-0.5 text-md text-muted" aria-hidden="true">Q</span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label htmlFor="question" className="text-md font-medium text-ink">Your question</label>
                <button
                  type="button"
                  onClick={() => setUploadMode(!uploadMode)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-pill px-2 text-sm text-ink-2 motion-calm hover:bg-paper-2 hover:text-ink"
                >
                  {uploadMode ? <Type aria-hidden="true" size={16} /> : <Image aria-hidden="true" size={16} />}
                  {uploadMode ? 'Type it instead' : 'Use a photo'}
                </button>
              </div>

              <div className="col-start-2 flex flex-col gap-4">
                {uploadMode ? (
                  <ImageUploader onSolve={handleImageSolve} onSwitchToText={() => setUploadMode(false)} disabled={!config} />
                ) : (
                  <>
                    <div className="relative">
                      <textarea
                        id="question"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        maxLength={3000}
                        placeholder="Paste the whole question, including any part letters, like (b)(ii)"
                        className="min-h-36 w-full resize-y rounded-card border border-field bg-paper-3 p-4 pr-20 text-reading leading-relaxed text-ink placeholder:text-muted motion-calm hover:border-muted focus-visible:border-accent"
                      />
                      {question && (
                        <button
                          type="button"
                          onClick={() => setQuestion('')}
                          className="absolute right-2 top-2 inline-flex h-9 items-center rounded-pill px-3 text-sm text-muted motion-calm hover:bg-paper-2 hover:text-ink"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Button type="submit" size="lg" disabled={!ready} className="sm:w-auto">
                        Solve question <Send aria-hidden="true" size={18} />
                      </Button>
                      {!ready && (
                        <p className="text-sm text-muted">
                          {config ? 'Paste the question to continue.' : 'Choose a subject first.'}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </form>
        </section>

        <aside aria-label="Your activity" className="flex min-w-0 flex-col gap-10 lg:border-l lg:border-rule lg:pl-10">
          <RecentActivity />
          <QuickStart onShortcutClick={handleQuickStart} />
        </aside>
      </main>
    </div>
  );
}
