import { flowSection, moodSection, symptomsSection } from '../app/log-sections.js';
import * as content from './content.js';
import { copy } from './copy.js';
import { hormoneGuide } from './features/hormones.js';
import { workoutTips } from './features/workouts.js';
import { selfCareTips } from './features/self-care.js';
import { tryingForABaby } from './features/trying-for-a-baby.js';
import { pillSection, pillTracker } from './features/pill-tracker.js';
import { energySection } from './features/energy.js';
import { noteSection } from './features/private-note.js';

export const edition = {
  id: 'mycycle',
  name: 'My Cycle',
  version: '1.0.1',
  wordmark: { text: 'MY CYCLE', mark: '.' },
  storageKey: 'mycycle.v1',
  copy,
  content,
  features: [hormoneGuide, workoutTips, selfCareTips, tryingForABaby, pillTracker],
  logSheet: [flowSection({ heaviness: copy.log.heaviness }), energySection, pillSection, moodSection(), symptomsSection, noteSection],
};
