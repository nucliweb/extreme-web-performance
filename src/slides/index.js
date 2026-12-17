// The slides of the deck, in order. Each module holds its markup once and its
// text in every language.
import cover from './cover.js';
import talkOrigin from './talk-origin.js';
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
import traceCls from './trace-cls.js';
import traceInteraction from './trace-interaction.js';
import whatIsPerfetto from './what-is-perfetto.js';
import tracePerfetto from './trace-perfetto.js';
import devtoolsVsPerfetto from './devtools-vs-perfetto.js';
import thirdPartyBlocking from './third-party-blocking.js';
import backToDevtools from './back-to-devtools.js';
import youtubeNetwork from './youtube-network.js';
import youtubeLayers from './youtube-layers.js';
import baseline from './baseline.js';
import menuDialog from './menu-dialog.js';
import yieldMainThread from './yield-main-thread.js';
import lcpImage from './lcp-image.js';
import youtubeEmbed from './youtube-embed.js';
import clsReserve from './cls-reserve.js';
import mwg from './mwg.js';
import mwgDemo from './mwg-demo.js';
import papercuts from './papercuts.js';
import { method, adoption, thanks } from './closing.js';
import { oneMoreThing, androidUsb, androidWhy } from './one-more-thing.js';

export const slides = [
  // Opening
  cover,
  talkOrigin,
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
  traceCls,
  traceInteraction,
  whatIsPerfetto,
  tracePerfetto,
  devtoolsVsPerfetto,
  thirdPartyBlocking,
  backToDevtools,
  youtubeNetwork,
  youtubeLayers,
  // Block 3: Modern
  modern,
  baseline,
  menuDialog,
  yieldMainThread,
  lcpImage,
  youtubeEmbed,
  clsReserve,
  mwg,
  mwgDemo,
  papercuts,
  // Closing
  method,
  adoption,
  oneMoreThing,
  androidUsb,
  androidWhy,
  thanks,
];
