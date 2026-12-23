import { inThisLanguage } from './language.js';

const plural = (amount, noun) => `${amount} ${noun}${amount === 1 ? '' : 's'}`;
const THAI_UNITS = { day: 'วัน', period: 'ครั้ง', mood: 'อารมณ์', 'full cycle': 'รอบ' };

export const words = inThisLanguage({
  en: { locale: 'en-GB', undo: 'Undo', close: 'Close', cancel: 'Cancel', tiny: 'under 2%', count: plural },
  th: { locale: 'th-TH', undo: 'เลิกทำ', close: 'ปิด', cancel: 'ยกเลิก', tiny: 'ไม่ถึง 2%', count: (amount, noun) => `${amount} ${THAI_UNITS[noun]}` },
});
