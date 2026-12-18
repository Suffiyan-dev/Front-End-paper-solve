// The subject list the app falls back on when GET /subjects can't be reached, and the boards and
// levels planned for later. The server's own list always wins: an entry here only fills a gap.
//
// The Cambridge O Level entries mirror D:/PaperSolve/configs/subjects/cambridge/o-level. Everything
// else is a plan, shown as "Coming soon" and never selectable. PLACEHOLDER: confirm the boards,
// levels and subjects below are the ones PaperSolve means to add.
import type { SubjectInfo, SubjectStatus } from './subjects';

function entry(board: [string, string], level: [string, string], slug: string, name: string, code: string,
  status: SubjectStatus = 'planned', papers: string[] = []): SubjectInfo {
  const available = status !== 'planned';
  return {
    slug, name, code, board: board[0], board_name: board[1], level: level[0], level_name: level[1],
    status, available, papers, uses_paper: slug === 'maths' && available, aliases: [],
  };
}

const CAMBRIDGE: [string, string] = ['cambridge', 'Cambridge'];
const FEDERAL: [string, string] = ['fbise', 'Federal Board (FBISE)'];
const PUNJAB: [string, string] = ['bise-punjab', 'Punjab boards (BISE)'];

const O_LEVEL: [string, string] = ['o-level', 'O Level'];
const A_LEVEL: [string, string] = ['a-level', 'A Level'];
const MATRIC: [string, string] = ['matric', 'Matric (SSC)'];
const FSC: [string, string] = ['fsc', 'FSc (HSSC)'];

const science = (board: [string, string], level: [string, string]) => [
  entry(board, level, 'physics', 'Physics', ''),
  entry(board, level, 'chemistry', 'Chemistry', ''),
  entry(board, level, 'maths', 'Mathematics', ''),
  entry(board, level, 'biology', 'Biology', ''),
];

export const CATALOGUE: SubjectInfo[] = [
  entry(CAMBRIDGE, O_LEVEL, 'physics', 'Physics', '5054', 'supported', ['21', '22']),
  entry(CAMBRIDGE, O_LEVEL, 'maths', 'Mathematics (Syllabus D)', '4024', 'building', ['11', '12', '21', '22']),
  entry(CAMBRIDGE, O_LEVEL, 'chemistry', 'Chemistry', '5070'),
  entry(CAMBRIDGE, O_LEVEL, 'computer-studies', 'Computer Science', '2210'),
  entry(CAMBRIDGE, O_LEVEL, 'english-language', 'English Language', '1123'),
  entry(CAMBRIDGE, O_LEVEL, 'islamiyat', 'Islamiyat', '2058'),
  entry(CAMBRIDGE, O_LEVEL, 'pakistan-studies', 'Pakistan Studies', '2059'),
  entry(CAMBRIDGE, A_LEVEL, 'physics', 'Physics', '9702'),
  entry(CAMBRIDGE, A_LEVEL, 'chemistry', 'Chemistry', '9701'),
  entry(CAMBRIDGE, A_LEVEL, 'maths', 'Mathematics', '9709'),
  ...science(FEDERAL, MATRIC),
  ...science(FEDERAL, FSC),
  ...science(PUNJAB, MATRIC),
  ...science(PUNJAB, FSC),
];

const key = (s: SubjectInfo) => `${s.board}/${s.level}/${s.slug}`;

/** The server's list, in its order, followed by the planned entries it doesn't name. */
export function withPlanned(server: SubjectInfo[]): SubjectInfo[] {
  const known = new Set(server.map(key));
  return [...server, ...CATALOGUE.filter((s) => !known.has(key(s)))];
}
