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
import { pinLock } from './features/pin-lock.js';
import { reminders } from './features/reminders.js';
import { partnerLink } from './features/partner-link.js';
import { doctorSummary } from './features/doctor-summary.js';
import { pregnancyEnding } from './features/pregnancy-ending.js';

export const edition = {
  id: 'mycycle',
  name: 'My Cycle',
  version: '1.17.0',
  wordmark: { text: 'MY CYCLE', mark: '.' },
  storageKey: 'mycycle.v1',
  copy,
  content,
  otherAppName: 'WATCHOUT!',
  speaksForHer: true,
  features: [partnerLink, pinLock, healthChecks, situation, hormoneGuide, workoutTips, selfCareTips, hardDaysHelp, tryingForABaby, pillTracker, reminders, whatHelped, doctorSummary, pregnancyEnding],
  logSheet: [flowSection, heavySignsSection, painSection, energySection, pillSection, moodSection, symptomsSection, whatHelpedSection, noteSection],
};
