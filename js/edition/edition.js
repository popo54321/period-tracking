import { flowSection, moodSection, symptomsSection } from '../app/log-sections.js';
import * as content from './content.js';
import { copy } from './copy.js';
import { hormoneGuide } from './features/hormones.js';
import { workoutTips } from './features/workouts.js';
import { selfCareTips } from './features/self-care.js';
import { hardDaysHelp } from './features/hard-days-help.js';
import { tryingForABaby } from './features/trying-for-a-baby.js';
import { pillSection, pillTracker } from './features/pill-tracker.js';
import { energySection } from './features/energy.js';
import { noteSection } from './features/private-note.js';
import { situation } from './features/situation.js';
import { heavySignsSection, painSection } from './features/pain-and-bleeding.js';
import { whatHelped, whatHelpedSection } from './features/what-helped.js';
import { healthChecks } from './features/health-checks.js';
import { doctorSummary } from './features/doctor-summary.js';
import { pregnancyEnding } from './features/pregnancy-ending.js';

export const edition = {
  id: 'mycycle',
  name: 'My Cycle',
  version: '1.4.1',
  wordmark: { text: 'MY CYCLE', mark: '.' },
  storageKey: 'mycycle.v1',
  copy,
  content,
  otherApp: { appName: 'WATCHOUT!' },
  features: [healthChecks, situation, hormoneGuide, workoutTips, selfCareTips, hardDaysHelp, tryingForABaby, pillTracker, whatHelped, doctorSummary, pregnancyEnding],
  logSheet: [flowSection({ heaviness: copy.log.heaviness }), heavySignsSection, painSection, energySection, pillSection, moodSection({ canPickSeveral: true, helper: copy.log.severalMoods }), symptomsSection, whatHelpedSection, noteSection],
};
