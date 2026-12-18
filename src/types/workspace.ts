import type { AskRequest, AskResponse } from '../lib/ask';

export interface QuestionMetadata {
  board: string;
  level: string;
  subject: string;
  marks: number;
}

/** The choices a session asks with: ids and slugs from GET /subjects, and the marks. */
export interface SessionConfig {
  board: string;
  level: string;
  subject: string;
  marks: number;
}

/** What the dashboard hands the workspace when the student presses Solve. */
export interface WorkspaceLaunch {
  question?: string;
  config?: SessionConfig;
  image?: File;
  instructions?: string;
}

export type MessageRole = 'user' | 'assistant';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  metadata?: QuestionMetadata;
  /** A photo the question came with. */
  imageUrl?: string;
  /** Assistant messages: the request being answered, and where it got to. */
  request?: AskRequest;
  pending?: boolean;
  response?: AskResponse;
  failure?: 'network';
  // Earlier answer fields, kept for compatibility with older code
  answerType?: 'numerical' | 'theory';
  formula?: string;
  substitution?: string;
  calculation?: string;
  finalAnswer?: string;
  markAllocation?: string[];
  references?: {
    id: string;
    title: string;
    snippet: string;
  }[];
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  metadata: QuestionMetadata;
  createdAt: Date;
  updatedAt: Date;
}
