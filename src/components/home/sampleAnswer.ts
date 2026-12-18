import type { AnsweredResponse } from '../../lib/ask';

// The homepage's example: a real Physics question, answered in PaperSolve's four parts, to show the layout.
// It claims no past-paper match and no examiner report, because it is an illustration, not a served answer.
export const SAMPLE_QUESTION = 'Describe how you would find the resistance of a length of wire using an ammeter and a voltmeter. You may draw a circuit diagram.';
export const SAMPLE_MARKS = 4;

export const SAMPLE_ANSWER: AnsweredResponse = {
  status: 'answered',
  answer: '',
  sections: {
    answer_lines: [
      'Connect the wire in series with a cell, a switch, an ammeter and a variable resistor.',
      'Connect a voltmeter in parallel across the wire only.',
      'Record the current I and the potential difference V for several settings of the variable resistor.',
      'Calculate R = V / I for each pair of readings and take the average.',
    ],
    marks_breakdown: ['ammeter in series with the wire', 'voltmeter in parallel across the wire', 'several readings of V and I', 'answer mark: R = V / I, averaged'],
    mistakes_source: 'general',
    examiner_quote: '',
    common_mistakes: ['Putting the voltmeter in series with the wire, so it reads the supply, not the wire', 'Taking one reading only, when the method asks for several and an average'],
    diagram: ['A single series loop: cell, switch, ammeter, variable resistor and the wire', 'The voltmeter joined across the two ends of the wire only', 'Label the meters A and V'],
    marks_source: 'model',
  },
  evidence_strength: 'partial',
  evidence_note: 'Every answer says how closely it matched past mark schemes, so you know when to check with your teacher.',
  matched_mark_scheme: null,
  warnings: [],
};
