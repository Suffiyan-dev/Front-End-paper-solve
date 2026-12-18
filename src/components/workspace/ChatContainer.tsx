import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSubjects } from '../../hooks/useSubjects';
import { ask, NetworkError, type AskRequest } from '../../lib/ask';
import type { SubjectInfo } from '../../lib/subjects';
import type { Message, QuestionMetadata, SessionConfig, WorkspaceLaunch } from '../../types/workspace';
import { useToast } from '../ui/useToast';
import { MarksSelector } from '../ui/MarksSelector';
import { marksInText } from '../../constants/exam';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import ContextBar from './ContextBar';
import EmptyState from './EmptyState';
import Composer from './Composer';
import QuestionCard from '../chat/QuestionCard';
import AnswerCard from '../chat/AnswerCard';
import LoadingAnswer from '../chat/LoadingAnswer';
import StatusCard from '../chat/StatusCard';

interface ChatContainerProps {
  sidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

const newId = () => Math.random().toString(36).slice(2, 10);

/** The marks a question carries: the session's setting, unless the question ends with its own, like [3]. */
function marksFor(text: string, fallback: number) {
  return marksInText(text.trim()) ?? fallback;
}

const ChatContainer: React.FC<ChatContainerProps> = ({ sidebarOpen, onToggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const launch = useRef(location.state as WorkspaceLaunch | null);
  const { addToast } = useToast();

  const [messages, setMessages] = useState<Message[]>([]);
  const [isInitial, setIsInitial] = useState(true);
  const [editing, setEditing] = useState(false);
  const [seed, setSeed] = useState<{ text: string; nonce: number }>();
  const controllers = useRef(new Map<string, AbortController>());
  const scroller = useRef<HTMLDivElement>(null);

  // The session starts on what the dashboard chose, or on the first subject the server can answer.
  const subjects = useSubjects();
  const list: SubjectInfo[] = subjects.status === 'ready' ? subjects.subjects : [];
  const [config, setConfig] = useState<SessionConfig | null>(launch.current?.config ?? null);
  useEffect(() => {
    if (config || subjects.status !== 'ready') return;
    const first = subjects.subjects.find((s) => s.available);
    if (first) setConfig({ board: first.board, level: first.level, subject: first.slug, marks: 5 });
  }, [config, subjects]);

  const keyOf = (s: { board: string; level: string; subject?: string; slug?: string }) => `${s.board}/${s.level}/${s.subject ?? s.slug}`;
  const current = config ? list.find((s) => keyOf(s) === keyOf(config)) : undefined;
  const sessionMetadata: QuestionMetadata = {
    board: current?.board_name ?? '',
    level: current?.level_name ?? '',
    subject: current?.name ?? (subjects.status === 'error' ? 'Subjects unavailable' : subjects.status === 'loading' ? 'Loading subjects…' : ''),
    marks: config?.marks ?? 5,
  };

  // Questions still being answered are cancelled only when the page really closes. React's StrictMode
  // unmounts and remounts every component once in development; cancelling then would drop the
  // question the dashboard just sent and leave its answer loading for ever.
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      setTimeout(() => {
        if (!mounted.current) controllers.current.forEach((c) => c.abort());
      });
    };
  }, []);

  /** Asks the server and writes the reply into the assistant message with this id. */
  const run = useCallback(async (id: string, request: AskRequest) => {
    const controller = new AbortController();
    controllers.current.set(id, controller);
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, request, pending: true, response: undefined, failure: undefined } : m)));
    try {
      const response = await ask(request, controller.signal);
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, pending: false, response } : m)));
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, pending: false, failure: error instanceof NetworkError ? 'network' : undefined, response: error instanceof NetworkError ? undefined : { status: 'error', message: 'Something went wrong. Please try again.' } } : m)));
    } finally {
      controllers.current.delete(id);
    }
  }, []);

  const handleSend = useCallback((text: string, image?: File, patch: Partial<AskRequest> = {}) => {
    if (!config) return;
    setIsInitial(false);
    setEditing(false);
    const marks = patch.marks ?? marksFor(text, config.marks);
    const question = text || 'The question is in the attached photo.';
    const userMsg: Message = {
      id: newId(),
      role: 'user',
      content: question,
      timestamp: new Date(),
      metadata: { ...sessionMetadata, marks },
      imageUrl: image ? URL.createObjectURL(image) : undefined,
    };
    const replyId = newId();
    const request: AskRequest = { question, marks, board: config.board, level: config.level, subject: config.subject, ...patch };
    setMessages((prev) => [...prev, userMsg, { id: replyId, role: 'assistant', content: '', timestamp: new Date(), pending: true, request }]);
    run(replyId, request);
    requestAnimationFrame(() => scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' }));
  }, [config, run, sessionMetadata]);

  // A question handed over from the dashboard is asked once, then cleared so a reload doesn't ask again.
  const launched = useRef(false);
  useEffect(() => {
    const l = launch.current;
    // wait for the subject list, so the question is labelled with its subject and not "Loading subjects…"
    if (launched.current || !config || subjects.status === 'loading' || !l || (!l.question && !l.image)) return;
    launched.current = true;
    const text = l.question ?? (l.instructions ? `From the photo: ${l.instructions}` : '');
    handleSend(text, l.image);
    navigate(location.pathname, { replace: true, state: null });
  }, [config, subjects.status, handleSend, location.pathname, navigate]);

  const resend = (reply: Message, patch: Partial<AskRequest>) => {
    if (!reply.request) return;
    if (patch.subject && config) setConfig({ ...config, board: patch.board ?? config.board, level: patch.level ?? config.level, subject: patch.subject });
    run(reply.id, { ...reply.request, ...patch });
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      addToast('Answer copied', 'success');
    } catch {
      addToast("Couldn't copy. Select the text and copy it instead.", 'error');
    }
  };

  const editQuestion = (reply: Message) => setSeed({ text: reply.request?.question ?? '', nonce: Date.now() });

  const handleEditConfig = () => setEditing((open) => !open);
  const available = list.filter((s) => s.available);

  return (
    <div className="relative flex h-full flex-1 flex-col overflow-hidden">
      <ContextBar
        board={sessionMetadata.board}
        level={sessionMetadata.level}
        subject={sessionMetadata.subject}
        marks={sessionMetadata.marks}
        onEditConfig={config ? handleEditConfig : undefined}
        editing={editing}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={onToggleSidebar}
      />

      {editing && config && (
        <div className="reveal shrink-0 border-b border-rule bg-paper-2 px-4 py-5 sm:px-6">
          <div className="mx-auto grid w-full max-w-3xl gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-start">
            <Select
              label="Subject"
              value={keyOf(config)}
              onChange={(e) => {
                const s = list.find((x) => keyOf(x) === e.target.value);
                if (s) setConfig({ ...config, board: s.board, level: s.level, subject: s.slug });
              }}
            >
              {[...new Set(list.map((s) => `${s.board_name} ${s.level_name}`))].map((group) => (
                <optgroup key={group} label={group}>
                  {list.filter((s) => `${s.board_name} ${s.level_name}` === group).map((s) => (
                    <option key={keyOf(s)} value={keyOf(s)} disabled={!s.available}>
                      {s.name}{s.available ? '' : ' (coming soon)'}
                    </option>
                  ))}
                </optgroup>
              ))}
            </Select>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-ink">Marks</span>
              <MarksSelector value={config.marks} onChange={(m) => setConfig({ ...config, marks: m })} />
            </div>
          </div>
          <div className="mx-auto mt-4 flex w-full max-w-3xl justify-end">
            <Button variant="secondary" size="sm" onClick={() => setEditing(false)}>Done</Button>
          </div>
        </div>
      )}

      <div ref={scroller} className="flex flex-1 flex-col overflow-y-auto px-4 sm:px-6">
        {isInitial ? (
          <EmptyState onPromptClick={(q) => handleSend(q)} subject={available.length ? sessionMetadata.subject : undefined} />
        ) : (
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-8">
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return <QuestionCard key={msg.id} text={msg.content} metadata={msg.metadata!} imageUrl={msg.imageUrl} />;
              }
              if (msg.pending) return <LoadingAnswer key={msg.id} />;
              const marks = msg.request?.marks ?? sessionMetadata.marks;
              if (msg.response?.status === 'answered') {
                const answer = msg.response;
                return (
                  <AnswerCard
                    key={msg.id}
                    response={answer}
                    marks={marks}
                    onCopy={() => copy(answer.answer)}
                    onRegenerate={() => msg.request && run(msg.id, msg.request)}
                    onUnavailable={(label) => addToast(`${label} isn't available yet.`, 'info')}
                  />
                );
              }
              return (
                <StatusCard
                  key={msg.id}
                  kind={msg.failure ?? msg.response?.status ?? 'error'}
                  message={msg.response && 'message' in msg.response ? msg.response.message : ''}
                  onRetry={() => msg.request && run(msg.id, msg.request)}
                  onResend={(patch) => resend(msg, patch)}
                  onEditQuestion={() => editQuestion(msg)}
                  onExample={(q) => handleSend(q)}
                />
              );
            })}
          </div>
        )}
      </div>

      <Composer onSend={(text, image) => handleSend(text, image)} seed={seed} disabled={!config} />
    </div>
  );
};

export default ChatContainer;
