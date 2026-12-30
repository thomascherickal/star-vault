import { repairPins } from '../rules/five.js';
import { sample } from './sample.js';
import { storiesScreen } from './stories.js';
import { editorScreen } from './editor.js';
import { fiveScreen } from './five.js';
import { questionsScreen } from './questions.js';
import { practiceScreen } from './practice.js';
import { printScreen } from './print.js';
import { settingsScreen } from './settings.js';

const story = {
  id: 'str', title: 'str', situation: 'str', task: 'str', action: 'str', result: 'str',
  requirement: 'str', tags: { list: 'str' }, link: 'str', noNumber: 'bool', change: 'str',
  pinned: 'bool', createdAt: 'num', updatedAt: 'num', sample: { opt: 'bool' },
};
const practice = {
  id: 'str', storyId: 'str', at: 'num', seconds: 'num', rating: { oneOf: ['Smooth', 'OK', 'Shaky'] },
  note: 'str', updatedAt: { opt: 'num' }, sample: { opt: 'bool' },
};

const minutes = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
/** What the assistant is told about the saved stories when screen sharing is on. Titles and times only. */
function context(data) {
  const pinned = data.stories.filter((s) => s.pinned).map((s) => s.title || 'Untitled');
  const titles = new Map(data.stories.map((s) => [s.id, s.title || 'Untitled']));
  const recent = [...data.practices].sort((a, b) => b.at - a.at).slice(0, 5)
    .map((p) => `${titles.get(p.storyId) ?? 'a deleted story'} ${minutes(p.seconds)} (${p.rating})`);
  return `${data.stories.length} stories; pinned to My Five: ${pinned.join('; ') || 'none'}. ${data.practices.length} practice runs; latest: ${recent.join('; ') || 'none'}. Speaking speed ${data.settings.wpm} words a minute.`;
}

const storyTitle = (r, all) => all.stories.find((s) => s.id === r.storyId).title; // every sample run has its story
/** The Sample Data tab: stories by their first tag (nearly every story proves its own requirement), runs by story. */
const sampleView = {
  sections: [
    { collection: 'stories', title: 'Stories', groupBy: (r) => r.tags[0],
      item: (r) => ({ title: r.title, lines: [`Situation: ${r.situation}`, `Task: ${r.task}`, `Action: ${r.action}`, `Result: ${r.result}`], tags: [r.requirement, ...r.tags] }) },
    { collection: 'practices', title: 'Practice runs', groupBy: storyTitle,
      item: (r) => ({ title: `${minutes(r.seconds)}, ${r.rating}`, lines: [new Date(r.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), r.note] }) },
  ],
};

export const app = {
  slug: 'star-vault',
  name: 'STAR Vault',
  about: 'Keep your interview stories and rehearse them against the clock. It goes with Chapter 8 of RECRUITED, where you prepare five proof stories and say each one aloud in under two minutes.',
  defaults: { wpm: 130 },
  settingsSpec: { wpm: 'num' },
  collections: { stories: story, practices: practice },
  labels: { stories: 'stories', practices: 'practice runs' },
  repair: repairPins,
  sample,
  sampleView,
  explain: {
    what: 'STAR Vault keeps your interview stories in one place and helps you say them well. Each story follows STAR: the Situation, your Task, the Action you took and the Result, ideally with a number. You pin your best five, match them to the questions that worry you, and rehearse each one aloud against a two-minute clock.',
    steps: [
      'Open Stories and press New story. Write the situation, task, action and result in your own words.',
      'Add the job requirement the story proves and a few tags, so you can find it when a question comes up.',
      'Pin your strongest five in My Five, covering different requirements.',
      'Open Questions, pick one that worries you and choose the story that answers it.',
      'Open Practise, press Start and say the story aloud. Aim for under two minutes, then rate how it went.',
    ],
    preview: '',
  },
  ai: {
    queries: [
      'Which job requirement should my next story prove?',
      'How do I turn a vague result into one with a number?',
      'Is my Action part about what I did, or what the team did?',
      'Which five stories should I pin for a product manager interview?',
      'My story runs over two minutes. What should I cut first?',
      'How do I answer "tell me about a time you failed" with STAR?',
      'Which of my stories fits a question about conflict with a colleague?',
      'How often should I rehearse each story before the interview?',
      'How can I make the Situation shorter without losing the point?',
      'What follow-up questions might an interviewer ask about this story?',
    ],
    context,
  },
  routes: [
    { path: '', label: 'Stories', render: storiesScreen },
    { path: 'five', label: 'My Five', render: fiveScreen },
    { path: 'questions', label: 'Questions', render: questionsScreen },
    { path: 'practice', label: 'Practise', render: practiceScreen },
    { path: 'settings', label: 'Settings', render: settingsScreen },
    { path: 'story', render: editorScreen },
    { path: 'print', render: printScreen },
  ],
};
