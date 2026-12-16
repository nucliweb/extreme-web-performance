// Turns the document into a slide deck. Without this script the page is a
// plain, fully readable document: every slide and its notes are visible.
// Adapted from the deck of "El árbol de accesibilidad frágil" (A11y Conf 2026).
(() => {
  const root = document.documentElement;
  const slides = [...document.querySelectorAll('.slide')];
  const controls = document.querySelector('#deck-controls');
  const announcer = document.querySelector('#announcer');
  const counter = document.querySelector('#slide-counter');
  const prevButton = document.querySelector('#prev-slide');
  const nextButton = document.querySelector('#next-slide');
  const notesButton = document.querySelector('#toggle-notes');
  const documentButton = document.querySelector('#toggle-document');
  const helpButton = document.querySelector('#open-help');
  const help = document.querySelector('#help');
  const shortcutsCheckbox = document.querySelector('#single-key-shortcuts');
  const themeRadios = [...document.querySelectorAll('input[name="theme"]')];
  const viewRadios = [...document.querySelectorAll('input[name="view"]')];
  const viewButton = document.querySelector('#toggle-view');
  const languageLinks = [...document.querySelectorAll('#languages a[hreflang]')];
  const baseTitle = document.title;

  // Every message the script announces comes from the page, in its language.
  // {n}, {total} and {title} are filled in here.
  const messages = JSON.parse(document.querySelector('#deck-messages').textContent);
  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
  const t = {
    ...messages,
    slide: (n, total, title) => fill(messages.slide, { n, total, title }),
    slideCount: (total) => fill(messages.slideCount, { total }),
    theme: { system: messages.themeSystem, light: messages.themeLight, dark: messages.themeDark },
    view: { visual: messages.viewVisual, text: messages.viewText },
  };

  // Preferences survive reloads. Storage can be unavailable (private modes),
  // in which case the defaults simply apply.
  const STORAGE_KEY = 'deck-preferences';
  const LANGUAGE_KEY = 'deck-language';
  const preferences = { notes: false, documentMode: false, singleKeyShortcuts: true, theme: 'system', view: 'visual', controlsHidden: false };
  try {
    Object.assign(preferences, JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {});
  } catch {}
  const savePreferences = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {}
  };

  const titleOf = (slide) => slide.querySelector('h1, h2').textContent.replace(/\s+/g, ' ').trim();
  let current = 0;

  const announce = (message) => {
    // Clearing first makes screen readers announce repeated messages too.
    announcer.textContent = '';
    setTimeout(() => {
      announcer.textContent = message;
    }, 50);
  };

  // The controls wrap onto more lines when zoomed; slides leave room for them.
  // With the bar hidden, slides take the whole height and the bar shows on
  // top of them only while it has focus or the pointer.
  const updateControlsHeight = () => {
    const height = preferences.controlsHidden ? 0 : controls.offsetHeight;
    root.style.setProperty('--controls-height', `${height}px`);
  };

  // Slides should fit the screen: shrink the visible slide's text in steps
  // until it does. The CSS keeps it at 1rem or more, so a zoomed-in page
  // scrolls instead of undoing the zoom. Hidden steps keep their space, so a
  // slide with steps is measured as it will look with all of them shown.
  const MIN_FIT = 0.6;
  const fitSlide = () => {
    const slide = slides[current];
    slide.style.removeProperty('--fit');
    if (preferences.documentMode || !slide.checkVisibility()) return;
    for (let fit = 0.95; fit >= MIN_FIT && slide.scrollHeight > slide.clientHeight; fit -= 0.05) {
      slide.style.setProperty('--fit', fit.toFixed(2));
    }
  };

  // A region that scrolls must be reachable with the keyboard (WCAG 2.1.1);
  // not every browser makes scroll containers focusable on its own.
  const updateScrollFocus = () => {
    for (const element of document.querySelectorAll('.slide, .notes')) {
      const scrolls = element.checkVisibility() && element.scrollHeight > element.clientHeight + 1;
      if (scrolls) element.tabIndex = 0;
      else element.removeAttribute('tabindex');
    }
  };

  // Steps: in the visual view, a slide reveals its steps one per "next", like
  // the builds of a slide app. A [data-build] list steps through its items
  // ("cumulative" keeps the earlier ones, "replace" shows one at a time);
  // otherwise the [data-step] elements of the slide (such as the pillars of
  // the cover title) switch on in the order of their number, cumulatively.
  // Outside the visual presentation every step is on.
  let step = 0;
  const stepsOf = (slide) => {
    const list = slide.querySelector('[data-build]');
    if (list) return { items: [...list.children], mode: list.dataset.build };
    const items = [...slide.querySelectorAll('[data-step]')].toSorted((a, b) => a.dataset.step - b.dataset.step);
    return items.length ? { items, mode: 'cumulative' } : null;
  };
  const stepsOn = () => !preferences.documentMode && preferences.view === 'visual';
  const firstStep = (steps) => (steps.mode === 'replace' ? 1 : 0);
  const applySteps = () => {
    for (const slide of slides) {
      const steps = stepsOf(slide);
      if (!steps) continue;
      const live = stepsOn() && slide === slides[current];
      steps.items.forEach((item, i) => {
        const off = live && (steps.mode === 'replace' ? i !== step - 1 : i >= step);
        item.toggleAttribute('data-step-off', off);
        // The step just reached, so a slide can single it out (a line of code).
        item.toggleAttribute('data-step-current', live && i === step - 1);
      });
    }
  };
  const cellText = (cell) => cell.textContent.replace(/\s+/g, ' ').trim();
  const itemMessage = (item) => {
    const heading = item.querySelector('h3');
    const summary = item.querySelector('.frame-summary');
    return heading ? `${cellText(heading)}. ${summary ? cellText(summary) : ''}`.trim() : cellText(item);
  };
  const next = () => {
    const steps = stepsOf(slides[current]);
    if (steps && stepsOn() && step < steps.items.length) {
      step += 1;
      applySteps();
      announce(itemMessage(steps.items[step - 1]));
      return;
    }
    goTo(current + 1, { entry: 'start' });
  };
  const previous = () => {
    const steps = stepsOf(slides[current]);
    if (steps && stepsOn() && step > firstStep(steps)) {
      step -= 1;
      applySteps();
      const shown = steps.items[step - 1];
      announce(shown ? itemMessage(shown) : slideMessage());
      return;
    }
    goTo(current - 1);
  };

  const render = () => {
    if (preferences.theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = preferences.theme;
    for (const radio of themeRadios) radio.checked = radio.value === preferences.theme;
    root.dataset.view = preferences.view;
    root.dataset.controls = preferences.controlsHidden ? 'hidden' : 'visible';
    updateControlsHeight();
    for (const radio of viewRadios) radio.checked = radio.value === preferences.view;
    viewButton?.setAttribute('aria-pressed', String(preferences.view === 'text'));
    root.dataset.notes = preferences.notes ? 'visible' : 'hidden';
    root.dataset.mode = preferences.documentMode ? 'document' : 'slides';
    notesButton.setAttribute('aria-pressed', String(preferences.notes));
    documentButton.setAttribute('aria-pressed', String(preferences.documentMode));
    shortcutsCheckbox.checked = preferences.singleKeyShortcuts;

    slides.forEach((slide, index) => {
      slide.hidden = !preferences.documentMode && index !== current;
    });
    prevButton.disabled = preferences.documentMode || current === 0;
    nextButton.disabled = preferences.documentMode || current === slides.length - 1;
    counter.textContent = preferences.documentMode ? t.slideCount(slides.length) : `${current + 1} / ${slides.length}`;
    applySteps();
    fitSlide();
    updateScrollFocus();
  };

  const goTo = (index, { announceIt = true, entry = 'end' } = {}) => {
    const target = Math.max(0, Math.min(slides.length - 1, index));
    if (target === current && announceIt) return;
    const steps = stepsOf(slides[target]);
    step = steps ? (entry === 'start' ? firstStep(steps) : steps.items.length) : 0;
    if (openDemo && target !== current) closeDemo();
    if (target !== current) hideAltText();
    const focusWasInSlide = slides[current].contains(document.activeElement);
    current = target;
    render();

    const slide = slides[current];
    history.replaceState(null, '', `#${slide.id}`);
    document.title = current === 0 ? baseTitle : `${titleOf(slide)} · ${baseTitle}`;
    if (focusWasInSlide) {
      // Never leave focus inside a slide that is now hidden.
      const heading = slide.querySelector('h1, h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    for (const link of languageLinks) link.hash = slide.id;
    if (announceIt) announce(slideMessage());
  };

  const slideMessage = () => t.slide(current + 1, slides.length, titleOf(slides[current]));

  const indexFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    // The hash may point at an element inside a slide.
    const element = id ? document.getElementById(id) : null;
    const slide = element?.closest('.slide');
    return slide ? slides.indexOf(slide) : 0;
  };

  const toggleNotes = () => {
    preferences.notes = !preferences.notes;
    savePreferences();
    render();
    announce(preferences.notes ? t.notesOn : t.notesOff);
  };

  const toggleDocumentMode = () => {
    preferences.documentMode = !preferences.documentMode;
    savePreferences();
    render();
    if (preferences.documentMode) {
      slides[current].scrollIntoView();
      announce(t.documentMode);
    } else {
      announce(`${t.presentationMode} ${slideMessage()}`);
    }
  };

  const setTheme = (theme) => {
    preferences.theme = theme;
    savePreferences();
    render();
    announce(t.theme[theme]);
    // An open interactive demo switches with the deck. The deck does not
    // write localStorage.theme: on a shared origin it belongs to other sites.
    if (openDemo && !openDemo.viewer) openDemo.frame.contentWindow?.postMessage({ theme }, location.origin);
  };

  // T switches to the opposite of the theme on screen, whether it comes from
  // the system or from an earlier choice.
  const toggleTheme = () => {
    const dark =
      preferences.theme === 'dark' ||
      (preferences.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    setTheme(dark ? 'light' : 'dark');
  };

  const setView = (view) => {
    const steps = stepsOf(slides[current]);
    if (steps) step = steps.items.length;
    preferences.view = view;
    savePreferences();
    render();
    announce(t.view[view]);
  };
  const toggleView = () => setView(preferences.view === 'text' ? 'visual' : 'text');

  const toggleControls = () => {
    preferences.controlsHidden = !preferences.controlsHidden;
    savePreferences();
    render();
    announce(preferences.controlsHidden ? t.controlsHidden : t.controlsShown);
  };

  // Charts for the visual view, drawn from the data tables. The table stays
  // in the page for screen readers (visually hidden in this view); the chart
  // only repeats it, so it is hidden from assistive technology. Each table
  // says how: data-chart="bars|columns|dots", data-chart-by="row" for one
  // panel per row (one per column otherwise), and the cells with data-value.
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const buildChart = (table) => {
    const type = table.dataset.chart;
    const headers = [...table.tHead.rows[0].cells];
    const rows = [...table.tBodies[0].rows];
    const withValue = (cell) => cell?.dataset.value !== undefined;
    const panels =
      table.dataset.chartBy === 'row'
        ? rows.map((row) => ({
            title: cellText(row.cells[0]),
            items: [...row.cells].filter(withValue).map((cell) => ({ label: cellText(headers[cell.cellIndex]), cell })),
          }))
        : headers.slice(1).map((header) => ({
            title: cellText(header),
            items: rows
              .map((row) => row.cells[header.cellIndex])
              .filter(withValue)
              .map((cell) => ({ label: cellText(cell.parentElement.cells[0]), cell })),
          }));

    const view = element('div', `chart-view chart-${type}`);
    view.setAttribute('aria-hidden', 'true');
    if (table.caption) view.append(element('p', 'chart-caption', cellText(table.caption)));
    const grid = element('div', 'chart-panels');
    view.append(grid);
    const dotsMax = Number(table.dataset.max ?? 0);
    for (const panel of panels.filter((p) => p.items.length)) {
      const max = Math.max(...panel.items.map(({ cell }) => Number(cell.dataset.value))) || 1;
      const box = element('div', 'chart-panel');
      if (panels.length > 1) box.append(element('p', 'chart-panel-title', panel.title));
      for (const { label, cell } of panel.items) {
        const value = Number(cell.dataset.value);
        const state = cell.classList.contains('is-good') ? ' is-good' : cell.classList.contains('is-poor') ? ' is-poor' : '';
        const item = element('div', `chart-item${state}`);
        item.style.setProperty('--share', String(value / max));
        const track = element('span', 'chart-track');
        if (type === 'dots') {
          for (let i = 0; i < dotsMax; i += 1) track.append(element('span', i < value ? 'chart-dot is-on' : 'chart-dot'));
        } else {
          track.append(element('span', 'chart-bar'));
        }
        item.append(element('span', 'chart-label', label), track, element('span', 'chart-value', cellText(cell)));
        box.append(item);
      }
      grid.append(box);
    }
    // The table moves into a wrapper that the visual view hides visually:
    // a table box does not shrink, a block does.
    const wrapper = element('div', 'chart-table');
    table.before(wrapper);
    wrapper.append(table);
    wrapper.after(view);
  };
  for (const table of document.querySelectorAll('table[data-chart]')) buildChart(table);

  // Demos: the screenshot and its text alternative stay; the button loads the
  // trace viewer (trace.cafe, Perfetto) or an interactive demo on top. A trace
  // viewer is hidden from assistive technology, which keeps reading the
  // screenshot's description.
  // A demo opens a URL of its own (data-demo-url, on the button or on its
  // .demo container) or a trace of the site (data-trace, a relative path),
  // which trace.cafe's Performance panel loads from where the deck is served.
  const TRACE_VIEWER = 'https://trace.cafe/devtools_front_end/trace_app.html';
  const traceViewerUrl = (path) => {
    const url = new URL(TRACE_VIEWER);
    url.searchParams.set('traceURL', new URL(path, document.baseURI).href);
    url.searchParams.set('panel', 'timeline');
    return url.href;
  };
  // With data-viewer="perfetto" the trace opens in Perfetto UI, which runs
  // the SQL of data-query once it loads (a startup command it allows from the
  // URL). Perfetto only fetches traces over HTTPS, so a deck served over HTTP
  // (npm start) hands it the trace with postMessage instead, the way its
  // documentation describes; from the loopback address it opens it without
  // asking. Over HTTPS, the same message would make it ask whether to trust
  // the deck, so there it gets the URL.
  const PERFETTO = 'https://ui.perfetto.dev';
  const traceUrlOf = (container) => new URL(container.dataset.trace, document.baseURI);
  const perfettoUrl = (container) => {
    const args = [['hideSidebar', 'true']];
    const trace = traceUrlOf(container);
    if (trace.protocol === 'https:') args.push(['url', trace.href]);
    const { query, queryTitle } = container.dataset;
    if (query) args.push(['startupCommands', JSON.stringify([{ id: 'dev.perfetto.RunQueryAndShowTab', args: [query, queryTitle] }])]);
    return `${PERFETTO}/#!/?${args.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&')}`;
  };
  const postTraceToPerfetto = async (frame, container) => {
    const trace = traceUrlOf(container);
    if (trace.protocol === 'https:') return;
    const buffer = await (await fetch(trace)).arrayBuffer();
    if (!frame.isConnected) return;
    // Perfetto answers PING with PONG once it listens for traces.
    const ping = setInterval(() => frame.contentWindow?.postMessage('PING', PERFETTO), 500);
    const onMessage = (event) => {
      if (event.source !== frame.contentWindow || event.data !== 'PONG') return;
      clearInterval(ping);
      window.removeEventListener('message', onMessage);
      const fileName = trace.pathname.split('/').pop();
      frame.contentWindow.postMessage({ perfetto: { buffer, title: fileName, fileName } }, PERFETTO, [buffer]);
    };
    window.addEventListener('message', onMessage);
    // Closing the demo removes the frame; stop asking it.
    const stop = new MutationObserver(() => {
      if (frame.isConnected) return;
      clearInterval(ping);
      window.removeEventListener('message', onMessage);
      stop.disconnect();
    });
    stop.observe(container, { childList: true });
  };
  const demoUrlOf = (button) => {
    const container = button.closest('.demo');
    if (container.dataset.viewer === 'perfetto') return perfettoUrl(container);
    const trace = button.dataset.trace || container.dataset.trace;
    return button.dataset.demoUrl || container.dataset.demoUrl || (trace ? traceViewerUrl(trace) : null);
  };
  let openDemo = null;
  const closeDemo = () => {
    if (!openDemo) return;
    const { container, openButton } = openDemo;
    if (document.fullscreenElement) document.exitFullscreen();
    container.querySelector('iframe')?.remove();
    container.querySelector('.demo-controls')?.remove();
    container.classList.remove('is-open');
    for (const button of container.querySelectorAll('.demo-open')) {
      button.hidden = !demoUrlOf(button);
    }
    openButton.focus();
    openDemo = null;
  };

  // Key hints: holding Alt (Option) alone for 2 s shows the key of every
  // button with a shortcut. They are only visual; screen readers get the
  // same information from aria-keyshortcuts.
  const KEY_LABELS = { ArrowLeft: '←', ArrowRight: '→', Escape: 'Esc' };
  const addKeyHint = (button) => {
    const keys = button.getAttribute('aria-keyshortcuts');
    if (!keys || button.querySelector('.key-hint')) return;
    const hint = element('span', 'key-hint', KEY_LABELS[keys] ?? keys);
    hint.setAttribute('aria-hidden', 'true');
    button.append(hint);
  };
  for (const button of document.querySelectorAll('button[aria-keyshortcuts]')) addKeyHint(button);
  let hintTimer = null;
  const hideHints = () => {
    clearTimeout(hintTimer);
    hintTimer = null;
    delete root.dataset.hints;
  };
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Alt') {
      hideHints();
      return;
    }
    if (event.repeat || hintTimer || event.ctrlKey || event.metaKey || event.shiftKey) return;
    hintTimer = setTimeout(() => {
      root.dataset.hints = 'visible';
    }, 2000);
  });
  document.addEventListener('keyup', (event) => {
    if (event.key === 'Alt') hideHints();
  });
  window.addEventListener('blur', hideHints);

  // Each "open" button loads its own URL, so a slide can offer more than one.
  for (const openButton of document.querySelectorAll('.demo .demo-open')) {
    const container = openButton.closest('.demo');
    const url = demoUrlOf(openButton);
    if (!url) continue;
    openButton.hidden = false;
    openButton.addEventListener('click', () => {
      closeDemo();
      const frame = document.createElement('iframe');
      // An interactive demo is accessible on its own; a trace viewer is not,
      // so it stays out of the accessibility tree and the screenshot speaks.
      const viewer = !container.hasAttribute('data-demo-interactive');
      // An interactive demo follows the theme of the deck (see setTheme).
      const src = new URL(url, document.baseURI);
      if (!viewer) src.searchParams.set('theme', preferences.theme);
      frame.src = src.href;
      frame.title = openButton.dataset.frameTitle;
      // When the deck runs locally, trace.cafe fetches the trace from the
      // loopback address, which Chrome only allows with this permission.
      frame.allow = 'local-network-access';
      if (viewer) {
        frame.setAttribute('aria-hidden', 'true');
        frame.tabIndex = -1;
      }
      const closeButton = element('button', 'demo-close', openButton.dataset.closeLabel);
      closeButton.type = 'button';
      closeButton.addEventListener('click', closeDemo);
      closeButton.setAttribute('aria-keyshortcuts', 'Escape');
      const fullscreenButton = element('button', 'demo-fullscreen', openButton.dataset.fullscreenLabel);
      fullscreenButton.type = 'button';
      fullscreenButton.setAttribute('aria-pressed', 'false');
      fullscreenButton.setAttribute('aria-keyshortcuts', 'F');
      fullscreenButton.addEventListener('click', () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else container.requestFullscreen?.();
      });
      const controlsRow = element('p', 'demo-controls');
      controlsRow.append(closeButton, fullscreenButton);
      addKeyHint(closeButton);
      addKeyHint(fullscreenButton);
      // Above the demo, so the controls bar never covers them.
      container.append(controlsRow, frame);
      container.classList.add('is-open');
      for (const button of container.querySelectorAll('.demo-open')) button.hidden = true;
      openDemo = { container, openButton, frame, closeButton, viewer, pointerOnFrame: false };
      frame.addEventListener('pointerenter', () => { if (openDemo) openDemo.pointerOnFrame = true; });
      frame.addEventListener('pointerleave', () => { if (openDemo) openDemo.pointerOnFrame = false; });
      closeButton.focus();
      if (container.dataset.viewer === 'perfetto') {
        frame.addEventListener('load', () => postTraceToPerfetto(frame, container), { once: true });
      }
    });
  }

  // Buttons that open and close dialogs declare it (commandfor and command,
  // invoker commands). Where the browser does not run them yet, the script
  // does the same.
  if (!('command' in HTMLButtonElement.prototype)) {
    for (const button of document.querySelectorAll('button[commandfor]')) {
      button.addEventListener('click', () => {
        const dialog = document.getElementById(button.getAttribute('commandfor'));
        const command = button.getAttribute('command');
        if (command === 'show-modal') dialog?.showModal();
        else if (command === 'close') dialog?.close();
      });
    }
  }

  // A trace viewer may take the focus while it loads, and the deck keys
  // (Esc, F, arrows) would stop working. Unless the presenter clicked into
  // it, the focus goes back to the close button.
  window.addEventListener('blur', () => {
    setTimeout(() => {
      if (openDemo?.viewer && document.activeElement === openDemo.frame && !openDemo.pointerOnFrame) openDemo.closeButton.focus();
    });
  });

  // Demo keys: O opens a slide's only demo; on a slide with several, 1, 2...
  // open each one, and O the first. F toggles fullscreen on the open demo.
  const demoButtonsOf = (slide) =>
    [...slide.querySelectorAll('.demo .demo-open')].filter(demoUrlOf);
  for (const slide of slides) {
    const buttons = demoButtonsOf(slide);
    buttons.forEach((button, i) => {
      button.setAttribute('aria-keyshortcuts', buttons.length === 1 ? 'O' : String(i + 1));
      addKeyHint(button);
    });
  }
  const openDemoNumber = (n) => demoButtonsOf(slides[current])[n - 1]?.click();
  const toggleDemoFullscreen = () => openDemo?.container.querySelector('.demo-fullscreen')?.click();

  document.addEventListener('fullscreenchange', () => {
    for (const button of document.querySelectorAll('.demo-fullscreen')) {
      button.setAttribute('aria-pressed', String(document.fullscreenElement === button.closest('.demo')));
    }
  });

  // Alt text on screen: A shows, over each image marked data-reveal-alt in
  // the current slide, the text a screen reader reads for it. The copy is
  // taken from the alt, so it never drifts, and it is hidden from assistive
  // technology, which already reads the alt of the image.
  const altCopies = [...document.querySelectorAll('img[data-reveal-alt]')].map((img) => {
    const copy = element('p', 'alt-reveal', img.alt);
    copy.setAttribute('aria-hidden', 'true');
    copy.hidden = true;
    (img.closest('picture') ?? img).after(copy);
    return copy;
  });
  const altCopiesOf = (slide) => altCopies.filter((copy) => slide.contains(copy));
  const hideAltText = () => {
    for (const copy of altCopies) copy.hidden = true;
  };
  const toggleAltText = () => {
    const copies = altCopiesOf(slides[current]);
    if (!copies.length) return;
    const show = copies.every((copy) => copy.hidden);
    for (const copy of copies) copy.hidden = !show;
    fitSlide();
    announce(show ? t.altShown : t.altHidden);
  };

  // The language links in the help, in their order, are the languages of the
  // deck; L opens the next one at the same slide. The choice is remembered
  // for the root page, and a flag lets the new page announce where the
  // person landed.
  const LANGUAGE_SWITCH_KEY = 'deck-language-switch';
  const markLanguageSwitch = (lang) => {
    try {
      sessionStorage.setItem(LANGUAGE_SWITCH_KEY, '1');
      localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {}
  };
  const nextLanguage = () => {
    if (languageLinks.length < 2) return;
    const index = languageLinks.findIndex((link) => link.hreflang === root.lang);
    const target = languageLinks[(index + 1) % languageLinks.length];
    markLanguageSwitch(target.hreflang);
    location.assign(target.href);
  };

  let returnFocusTo = null;
  const openHelp = () => {
    returnFocusTo = document.activeElement;
    help.showModal();
  };
  help.addEventListener('close', () => {
    returnFocusTo?.focus();
  });

  const isTyping = (target) =>
    target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], dialog') !== null;

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Escape' && openDemo) {
      event.preventDefault();
      closeDemo();
      return;
    }
    if (isTyping(event.target)) return;

    if (!preferences.documentMode) {
      const onButton = event.target.closest('button, a, summary');
      const actions = {
        ArrowRight: next,
        ArrowDown: next,
        PageDown: next,
        ArrowLeft: previous,
        ArrowUp: previous,
        PageUp: previous,
        // Home starts the talk over: the first slide at its first step.
        Home: () => goTo(0, { entry: 'start' }),
        End: () => goTo(slides.length - 1),
      };
      // Space activates a focused button or link; only use it to advance otherwise.
      if (!onButton) actions[' '] = next;
      if (actions[event.key]) {
        event.preventDefault();
        actions[event.key]();
        return;
      }
    }

    if (!preferences.singleKeyShortcuts) return;
    const shortcuts = {
      n: toggleNotes,
      d: toggleDocumentMode,
      t: toggleTheme,
      g: toggleView,
      h: toggleControls,
      l: nextLanguage,
      o: () => openDemoNumber(1),
      ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => [String(n), () => openDemoNumber(n)])),
      f: toggleDemoFullscreen,
      a: toggleAltText,
      '?': openHelp,
    };
    const action = shortcuts[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  });

  prevButton.addEventListener('click', previous);
  nextButton.addEventListener('click', next);
  notesButton.addEventListener('click', toggleNotes);
  documentButton.addEventListener('click', toggleDocumentMode);
  helpButton.addEventListener('click', openHelp);
  for (const radio of themeRadios) radio.addEventListener('change', () => setTheme(radio.value));
  for (const radio of viewRadios) radio.addEventListener('change', () => setView(radio.value));
  viewButton?.addEventListener('click', toggleView);
  for (const link of languageLinks) link.addEventListener('click', () => markLanguageSwitch(link.hreflang));
  shortcutsCheckbox.addEventListener('change', () => {
    preferences.singleKeyShortcuts = shortcutsCheckbox.checked;
    savePreferences();
  });
  window.addEventListener('hashchange', () => goTo(indexFromHash()));
  window.addEventListener('resize', () => {
    updateControlsHeight();
    fitSlide();
    updateScrollFocus();
  });
  // A lazy image can make a slide taller after it is shown; load does not
  // bubble, so listen in the capture phase.
  document.addEventListener('load', (event) => {
    if (event.target instanceof HTMLImageElement) {
      fitSlide();
      updateScrollFocus();
    }
  }, true);

  // Switch from document to presentation.
  root.classList.add('js');
  controls.hidden = false;
  updateControlsHeight();
  // Fonts, zoom and wrapping change the height of the bar.
  new ResizeObserver(() => {
    updateControlsHeight();
    fitSlide();
  }).observe(controls);
  current = indexFromHash();
  render();
  // The first slide shown starts at its first step, like after a "next".
  goTo(current, { announceIt: false, entry: 'start' });
  // Transitions start after the first paint, so nothing animates on load.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.dataset.ready = '';
  }));

  // After a language change the page reloads; say where the person landed.
  let switchedLanguage = false;
  try {
    switchedLanguage = sessionStorage.getItem(LANGUAGE_SWITCH_KEY) === '1';
    sessionStorage.removeItem(LANGUAGE_SWITCH_KEY);
  } catch {}
  if (switchedLanguage) announce(`${t.language} ${slideMessage()}`);
})();
