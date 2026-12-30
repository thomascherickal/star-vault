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
