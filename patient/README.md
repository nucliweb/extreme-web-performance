# The test page

A fictional ferry company homepage (Harbour Lines) for the live demo of the Modern block. It reproduces what the traces of a real site show: a main menu, a booking card, three tracking pixels and a video embed. It is not published with the deck.

## Run it

Open `index.html` in Chrome, or serve the folder:

```bash
npx serve patient
```

The box at the bottom right measures the latency of every interaction with the Event Timing API (last and worst, in milliseconds). It is a measuring aid, not part of the page. Reload the page to start a new session: the first click of a session is the most expensive one.

To see it as on stage, open DevTools, emulate a mobile device and set the CPU to 4x slowdown, then open the main menu and add a passenger.

## The live prompt

In Antigravity, with Modern Web Guidance, in Catalan, the language of the talk (the slide shows the same prompt):

> Millora l'INP del menú principal i dels clics d'aquesta pàgina amb funcionalitats modernes de la plataforma web, i mantén-la accessible.

In English: "Improve the INP of the main menu and of clicks on this page using modern web platform features, and keep it accessible."

Then reload, repeat the same clicks and compare the numbers in the box.
