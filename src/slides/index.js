// The slides of the deck, in order. Each module holds its markup once and its
// text in every language.
import cover from './cover.js';
import aboutMe from './about-me.js';
import agenda from './agenda.js';
import { cwv, extrem, modern } from './section.js';
import whatAreCwv from './what-are-cwv.js';
import whyP75 from './why-p75.js';
import labVsField from './lab-vs-field.js';
import cruxInPractice from './crux-in-practice.js';
import whyTrasmed from './why-trasmed.js';
import recordTrace from './record-trace.js';
import traceLoad from './trace-load.js';
import traceInteraction from './trace-interaction.js';

export const slides = [
  // Opening
  cover,
  aboutMe,
  agenda,
  // Block 1: Core Web Vitals
  cwv,
  whatAreCwv,
  whyP75,
  labVsField,
  cruxInPractice,
  whyTrasmed,
  // Block 2: Extrem
  extrem,
  recordTrace,
  traceLoad,
  traceInteraction,
  // Block 3: Modern
  modern,
];
