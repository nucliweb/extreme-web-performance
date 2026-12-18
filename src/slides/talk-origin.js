import { html } from '../html.js';
import { parsePillarMarks } from '../i18n.js';

// Where the title of the talk came from: the agenda card of the DevFest
// website and the chat with Alex Alemany about it (22 November 2026). Each
// "next" shows one turn of the chat; the last step lights the words of the
// three pillars in the card, as the cover does with the official title.

// Who speaks in each turn and when. The texts are in `text.<lang>.turns`,
// one array of messages per turn, in the same order.
const TURNS = [
  { from: 'joan', time: '00:50' },
  { from: 'alex', time: '09:51' },
  { from: 'joan', time: '09:52', sticker: true },
  // The second message replies to "Mola molt!".
  { from: 'alex', time: '09:52', quoteAt: 1 },
  // Alex reacts with a heart to the last message, inside its bubble.
  { from: 'joan', time: '09:53', reaction: true },
  { from: 'alex', time: '10:16' },
];

const marked = (text) => parsePillarMarks(text).map((part) =>
  part.pillar ? html`<mark class="pillar" data-pillar="${part.pillar}">${part.text}</mark>` : part.text);

// A face laughing to tears, drawn here: the deck has no emoji.
const sticker = (label) => html`
  <svg class="chat-sticker" role="img" aria-label="${label}" viewBox="0 0 64 64" width="64" height="64">
    <circle cx="32" cy="32" r="27" fill="#f7c948" stroke="#d9951a" stroke-width="2"/>
    <path d="M14 19 L25 24 L15 30" fill="none" stroke="#5a2d0c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 19 L39 24 L49 30" fill="none" stroke="#5a2d0c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M15 36 Q32 60 49 36 Z" fill="#5a2d0c"/>
    <path d="M17 37 Q32 44 47 37 L45.5 40.5 Q32 46 18.5 40.5 Z" fill="#ffffff"/>
    <path d="M9 30 Q4 38 8 42 Q13 44 13 38 Z" fill="#5ab4f2"/>
    <path d="M55 30 Q60 38 56 42 Q51 44 51 38 Z" fill="#5ab4f2"/>
  </svg>`;

const heart = html`<svg class="chat-heart" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path d="M12 21s-7.5-4.6-9.9-9.2A5.4 5.4 0 0 1 12 5.6a5.4 5.4 0 0 1 9.9 6.2C19.5 16.4 12 21 12 21z" fill="#e5484d"/></svg>`;

export default {
  id: 'talk-origin',
  section: 'opening',
  render: ({ t, lang }) => {
    const card = t.card;
    return html`
    <h2>${t.title}</h2>
    <div class="origin">
      <div class="origin-start">
        <article class="event-card" aria-label="${card.label}">
          <p class="event-time"><span>${card.time}</span> <span class="event-duration">${card.duration}</span></p>
          <h3 class="event-title"${lang === 'ca' ? '' : html` lang="ca"`}>${marked(card.title)}</h3>
          <p class="event-speaker">${card.speaker}</p>
          <p class="event-description">${marked(card.description)}</p>
          <p class="event-place">${card.place}</p>
        </article>
        <p class="chat-outcome" data-step="${TURNS.length + 1}">${t.outcome}</p>
      </div>
      <div class="chat" role="group" aria-label="${t.chatLabel}">
        <p class="chat-header"><span class="chat-avatar" aria-hidden="true">AA</span>${t.with}<span class="chat-date">${t.date}</span></p>
        <ol class="chat-log">
          ${TURNS.map((turn, i) => html`
          <li class="chat-turn chat-${turn.from === 'joan' ? 'out' : 'in'}" data-step="${i + 1}">
            <span class="chat-sender visually-hidden">${t.senders[turn.from]}</span>
            ${turn.sticker ? sticker(t.stickerAlt) : ''}
            ${t.turns[i].map((message, m) => html`
            <p class="chat-msg">${turn.quoteAt === m ? html`<span class="chat-quote"><span class="visually-hidden">${t.quote.reply}</span> <span class="chat-quote-from">${t.quote.from}</span> ${t.quote.text}</span> ` : ''}${message}${m === t.turns[i].length - 1 ? html`${turn.reaction ? html` <span class="chat-reaction">${heart}<span class="visually-hidden">${t.reaction}</span></span>` : ''} <time class="chat-time">${turn.time}</time>` : ''}</p>`)}
          </li>`)}
        </ol>
      </div>
    </div>
  `;
  },
  text: {
    ca: {
      title: "D'on surt aquesta xerrada",
      card: {
        label: "La xerrada a l'agenda del DevFest Menorca",
        time: '17:55–18:35',
        duration: '40 min',
        title: 'Web Performance {extrem:extrem} i {modern:noves fronteres del Frontend}',
        speaker: 'Joan León',
        description: "Tècniques clau de mesura, {cwv:Core Web Vitals} i com accelerar al màxim experiències d'usuari.",
        place: 'Auditori',
      },
      chatLabel: 'Conversa amb Alex Alemany',
      with: 'Alex Alemany',
      date: '22 de novembre',
      senders: { joan: 'Joan:', alex: 'Alex:' },
      turns: [
        ['Hola crack!', "Aquest títol tal xulo, te'l vaig passar jo?"],
        ['Bon dia! No, supòs que ells quan feien sa web ho van posar', 'En Sergi i en guillem'],
        ['Mola molt!'],
        ['Però bonu, està obert a canvi òbviament xD no sabia que havien posat exemple', 'Ah mira hahahh'],
        ['A veure si aconsegueixo que sigui extrem', 'Repte acceptat!'],
        ['A tope! Haha'],
      ],
      quote: { reply: 'En resposta a', from: 'Joan León', text: 'Mola molt!' },
      stickerAlt: 'Adhesiu: una cara que riu fins a plorar',
      reaction: "L'Alex hi reacciona amb un cor.",
      outcome: "Un títol d'exemple i un repte acceptat: d'aquí surten els tres blocs de la xerrada.",
      notes: [
        "Abans de començar, una confessió: el títol d'aquesta xerrada no el vaig proposar jo. El 22 de novembre vaig veure a l'agenda del DevFest una xerrada meva que es deia «Web Performance extrem i noves fronteres del Frontend», i li vaig preguntar a l'Alex Alemany si aquell títol li havia passat jo.",
        "La resposta va ser que no: en Sergi i en Guillem l'havien posat d'exemple mentre feien el web, i es podia canviar. Però m'agradava massa per canviar-lo, i li vaig dir que intentaria que la xerrada fos extrema de debò. Repte acceptat.",
        "D'aquell títol d'exemple surten els tres blocs: les Core Web Vitals de la descripció, la part extrema, i les noves fronteres del frontend, que són els estàndards moderns de la plataforma. El títol oficial ho diu amb altres paraules, però la idea és la mateixa.",
      ],
    },
    es: {
      title: 'De dónde sale esta charla',
      card: {
        label: 'La charla en la agenda del DevFest Menorca',
        time: '17:55–18:35',
        duration: '40 min',
        title: 'Web Performance {extrem:extrem} i {modern:noves fronteres del Frontend}',
        speaker: 'Joan León',
        description: 'Técnicas clave de medición, {cwv:Core Web Vitals} y cómo acelerar al máximo experiencias de usuario.',
        place: 'Auditorio',
      },
      chatLabel: 'Conversación con Alex Alemany',
      with: 'Alex Alemany',
      date: '22 de noviembre',
      senders: { joan: 'Joan:', alex: 'Alex:' },
      turns: [
        ['¡Hola, crack!', '¿Este título tan chulo te lo pasé yo?'],
        ['¡Buenos días! No, supongo que lo pusieron ellos cuando hacían la web', 'Sergi y guillem'],
        ['¡Mola mucho!'],
        ['Pero bueno, está abierto a cambios, obviamente xD no sabía que habían puesto un ejemplo', 'Ah, mira jajajj'],
        ['A ver si consigo que sea extremo', '¡Reto aceptado!'],
        ['¡A tope! Jaja'],
      ],
      quote: { reply: 'En respuesta a', from: 'Joan León', text: '¡Mola mucho!' },
      stickerAlt: 'Adhesivo: una cara que ríe hasta llorar',
      reaction: 'Alex reacciona con un corazón.',
      outcome: 'Un título de ejemplo y un reto aceptado: de aquí salen los tres bloques de la charla.',
      notes: [
        'Antes de empezar, una confesión: el título de esta charla no lo propuse yo. El 22 de noviembre vi en la agenda del DevFest una charla mía que se llamaba «Web Performance extrem i noves fronteres del Frontend» («Web Performance extremo y nuevas fronteras del Frontend»), y le pregunté a Alex Alemany si ese título se lo había pasado yo.',
        'La respuesta fue que no: Sergi y Guillem lo habían puesto de ejemplo mientras hacían la web, y se podía cambiar. Pero me gustaba demasiado para cambiarlo, y le dije que intentaría que la charla fuera extrema de verdad. Reto aceptado.',
        'De aquel título de ejemplo salen los tres bloques: las Core Web Vitals de la descripción, la parte extrema, y las nuevas fronteras del frontend, que son los estándares modernos de la plataforma. El título oficial lo dice con otras palabras, pero la idea es la misma.',
      ],
    },
    en: {
      title: 'Where this talk comes from',
      card: {
        label: 'The talk in the DevFest Menorca agenda',
        time: '17:55–18:35',
        duration: '40 min',
        title: 'Web Performance {extrem:extrem} i {modern:noves fronteres del Frontend}',
        speaker: 'Joan León',
        description: 'Key measurement techniques, {cwv:Core Web Vitals} and how to make user experiences as fast as possible.',
        place: 'Auditorium',
      },
      chatLabel: 'Chat with Alex Alemany',
      with: 'Alex Alemany',
      date: '22 November',
      senders: { joan: 'Joan:', alex: 'Alex:' },
      turns: [
        ['Hey, legend!', 'Did I send you this cool title?'],
        ['Morning! No, I guess they put it there when they were building the website', 'Sergi and guillem'],
        ['Love it!'],
        ["But anyway, it's open to change, obviously xD didn't know they'd put in a placeholder", 'Oh look hahahh'],
        ["Let's see if I can make it extreme", 'Challenge accepted!'],
        ['Go for it! Haha'],
      ],
      quote: { reply: 'Replying to', from: 'Joan León', text: 'Love it!' },
      stickerAlt: 'Sticker: a face laughing to tears',
      reaction: 'Alex reacts with a heart.',
      outcome: 'A placeholder title and a challenge accepted: that is where the three parts of the talk come from.',
      notes: [
        'Before we start, a confession: I did not come up with the title of this talk. On 22 November I saw a talk of mine on the DevFest agenda called “Web Performance extrem i noves fronteres del Frontend” (“Extreme web performance and new frontiers of the frontend”), and I asked Alex Alemany whether I had sent him that title.',
        'He had not: Sergi and Guillem had put it there as a placeholder while they were building the website, and it could be changed. But I liked it too much to change it, and I told him I would try to make the talk truly extreme. Challenge accepted.',
        'The three parts come from that placeholder title: the Core Web Vitals in the description, the extreme part, and the new frontiers of the frontend, which are the modern standards of the platform. The official title says it in other words, but the idea is the same.',
      ],
    },
  },
};
