export const PAIN_LEVELS = ['mild', 'moderate', 'severe'];
export const HEAVY_SIGNS = ['soaked', 'double', 'clots', 'leaked'];
export const PAIN_SIGNS = ['sexPain', 'weePain', 'pooPain'];
export const BLEEDING_AFTER_SEX = 'sexBleed';
export const OTHER_SIGNS = [...PAIN_SIGNS, BLEEDING_AFTER_SEX];

export const signsOn = (entry) => entry?.signs ?? [];
export const hasAnySign = (entry, signs) => signsOn(entry).some((sign) => signs.includes(sign));
export const isBadPain = (entry) => entry?.pain === 'severe' || Boolean(entry?.pain && entry.limited);
export const needsCheckInPregnancy = (entry) =>
  Boolean(entry?.flow) || isBadPain(entry) || hasAnySign(entry, [...HEAVY_SIGNS, BLEEDING_AFTER_SEX]);
export const hurtsToWee = (entry) => hasAnySign(entry, ['weePain']);
export const needsCheckAfterPregnancy = (entry) => entry?.pain === 'severe' || hasAnySign(entry, ['soaked', 'clots']);
