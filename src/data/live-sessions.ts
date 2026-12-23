// The live sessions included in the membership: single source for the time slots, the
// weekly programme and the holidays note. Shown by src/components/home/membership/LiveSchedule.astro.

export interface LiveSlot {
  label: string;
  /** Paris time (Europe/Paris), "HH:MM" (24 h); the page also shows it in the visitor's time zone */
  start: string;
  end: string;
}

export interface LiveDay {
  day: string;
  format: string;
  description: string;
  level: string;
}

/** The same session runs at both slots, every day of `liveDays` */
export const liveSlots: LiveSlot[] = [
  { label: 'Slot 1', start: '12:00', end: '13:00' },
  { label: 'Slot 2', start: '17:00', end: '18:00' },
];

export const liveDays: LiveDay[] = [
  { day: 'Monday', format: 'Grammar class', description: 'A structured lesson, like at school', level: 'A1/A2' },
  { day: 'Tuesday', format: 'Translation workshop', description: 'From English to French, sentence by sentence', level: 'B1/B2' },
  { day: 'Wednesday', format: 'Reading + discussion', description: 'Read a short text together, then talk about it', level: 'A1/A2' },
  { day: 'Thursday', format: 'Free talking', description: 'Ask anything, speak at your own pace', level: 'A2+' },
  { day: 'Friday', format: 'Themed discussion', description: 'A video or a text, then an open discussion', level: 'B1+' },
];

export const liveHolidaysNote =
  'Monday to Friday, all year round, outside my holidays (announced in advance, never more than one week at a time).';
