(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.IntersectionObserver || !Element.prototype.animate) return;

  const active = new Set();
  const entrances = new Map();
  const easing = 'cubic-bezier(.16, 1, .3, 1)';
  let stopped = Boolean(reducedMotion.matches || location.hash || window.scrollY > 0);
  let diagramReady = stopped;
  const observer = new IntersectionObserver(entries => {
    if (stopped) return;
    for (const entry of entries) {
      const entrance = entrances.get(entry.target);
      if (!entrance || !entry.isIntersecting || entry.intersectionRatio < entrance.minimum) continue;
      observer.unobserve(entry.target);
      entrances.delete(entry.target);
      entry.target.classList.remove('expressive-pending');
      entrance.play();
    }
  }, { threshold: [.08, .45], rootMargin: '0px 0px -24px 0px' });

  function animate(element, frames, timing) {
    if (stopped) return;
    const animation = element.animate(frames, { easing, fill: 'both', ...timing });
    active.add(animation);
    // Release the animation's layer after it reaches the unmodified final style.
    animation.finished.then(() => animation.cancel(), () => {}).finally(() => active.delete(animation));
    return animation;
  }

  function enter(element, { delay = 0, duration = 480, distance = 10, blur = 0 } = {}) {
    const style = getComputedStyle(element);
    const originalTransform = style.transform === 'none' ? '' : ` ${style.transform}`;
    const from = { opacity: 0, transform: `translateY(${distance}px)${originalTransform}` };
    const to = { opacity: style.opacity, transform: style.transform };
    if (blur) {
      from.filter = `blur(${blur}px)`;
      to.filter = style.filter;
    }
    animate(element, [from, to], { duration, delay });
  }

  function revealWhenReached(element, play, includeVisible = false, minimum = .08) {
    if (stopped) return;
    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      if (!includeVisible) return;
      const visibleHeight = Math.min(bounds.bottom, window.innerHeight - 24) - Math.max(bounds.top, 0);
      if (visibleHeight / bounds.height >= minimum) {
        play();
        return;
      }
    }
    if (bounds.bottom <= 0) return;
    entrances.set(element, { play, minimum });
    element.classList.add('expressive-pending');
    observer.observe(element);
  }

  function finishEntrances() {
    if (stopped) return;
    stopped = true;
    diagramReady = true;
    observer.disconnect();
    entrances.clear();
    for (const animation of active) animation.cancel();
    active.clear();
    document.querySelectorAll('.expressive-pending').forEach(element => element.classList.remove('expressive-pending'));
  }

  // A destination or a keyboard action should never wait for an entrance.
  document.addEventListener('keydown', event => {
    finishEntrances();
    if (event.target !== loopButton) setLoopPaused(true);
  }, { capture: true });
  document.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible') || event.target.closest('.expressive-pending')) {
      finishEntrances();
      if (event.target !== loopButton) setLoopPaused(true);
    }
  });
  window.addEventListener('hashchange', () => { finishEntrances(); refreshLoopVisibility(); });
  window.addEventListener('beforeprint', () => {
    finishEntrances();
    flowState.printing = true;
    syncLoop();
  });
  window.addEventListener('afterprint', () => { flowState.printing = false; syncLoop(); });
  reducedMotion.addEventListener('change', event => { if (event.matches) finishEntrances(); syncLoop(); });
  document.addEventListener('visibilitychange', syncLoop);
  window.addEventListener('pagehide', () => { flowState.pageActive = false; syncLoop(); });
  window.addEventListener('pageshow', event => {
    flowState.pageActive = true;
    if (event.persisted || window.scrollY > 0) finishEntrances();
    refreshLoopVisibility();
  });

  enter(document.querySelector('.landing-hello'), { duration: 360, distance: 7, blur: 1 });
  enter(document.getElementById('hero-title'), { duration: 520, delay: 55, distance: 10, blur: 2 });
  enter(document.querySelector('.landing-role'), { duration: 460, delay: 150, distance: 8 });
  enter(document.querySelector('.landing-intro'), { duration: 460, delay: 200, distance: 8 });
  animate(document.querySelector('.landing-name-stroke'), [
    { opacity: 0, transform: 'scaleX(.82)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 430, delay: 230 });

  const sketch = document.querySelector('.landing-sketch');
  // Animate outer groups so the original hand-drawn rotations remain intact.
  const stages = [...sketch.querySelectorAll('.stack-sketch > g')].map((group, index) => {
    const wrapper = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    wrapper.setAttribute('class', `motion-sketch-${['browser', 'services', 'data'][index]}`);
    group.before(wrapper);
    wrapper.append(group);
    return wrapper;
  });
  const accents = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  accents.setAttribute('class', 'motion-sketch-accents');
  const svg = sketch.querySelector('.stack-sketch');
  const accentPaths = [...svg.querySelectorAll(':scope > path:not(.sketch-connector)')];
  svg.append(accents);
  accents.append(...accentPaths);

  function makeSVG(name, attributes) {
    const element = document.createElementNS(svg.namespaceURI, name);
    for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
    return element;
  }

  // A short bridge makes the service's data read visible in the same drawing.
  const bridgePath = 'M218 348Q228 350 238 350';
  const bridge = makeSVG('path', { class: 'motion-sketch-bridge', d: bridgePath });
  svg.insertBefore(bridge, stages[1]);
  const feedback = stages.map(stage => {
    const panel = stage.querySelector('.sketch-panel');
    const outline = panel.cloneNode(false);
    outline.setAttribute('class', 'motion-sketch-feedback');
    panel.after(outline);
    return outline;
  });
  const smoothStep = progress => progress * progress * (3 - 2 * progress);
  const legs = [
    { name: 'request', d: 'M215 232v32q0 16-16 16h-39q-15 0-15 15v16', delay: 260, duration: 240 },
    { name: 'read', d: bridgePath, delay: 520, duration: 120 },
    { name: 'response', d: 'M305 311v-16q0-15-16-15h-58q-16 0-16-16v-31', delay: 710, duration: 260 }
  ].map(leg => {
    const guide = makeSVG('path', { class: 'motion-sketch-guide', d: leg.d });
    const marker = makeSVG('circle', { class: `motion-sketch-packet motion-sketch-packet--${leg.name}`, r: 3.5 });
    svg.append(guide, marker);
    const length = guide.getTotalLength();
    const frames = Array.from({ length: 49 }, (_, index) => {
      const offset = index / 48;
      const point = guide.getPointAtLength(length * smoothStep(offset));
      const fade = Math.min(1, offset / .16, (1 - offset) / .16);
      return { offset, transform: `translate(${point.x}px, ${point.y}px)`, opacity: smoothStep(fade) };
    });
    return { ...leg, marker, frames };
  });
  const acknowledge = [
    { node: 0, delay: 200, duration: 240 },
    { node: 1, delay: 450, duration: 200 },
    { node: 2, delay: 610, duration: 200 },
    { node: 0, delay: 900, duration: 180 }
  ];
  const flowTimeScale = 1.5;
  const pauseDuration = 2000;
  const flowSegments = [...legs, ...acknowledge];
  const flowStart = Math.min(...flowSegments.map(segment => segment.delay));
  const flowEnd = Math.max(...flowSegments.map(segment => segment.delay + segment.duration));
  const flowDuration = (flowEnd - flowStart) * flowTimeScale;
  const cycleDuration = flowDuration + pauseDuration;
  // The leading rest and trailing rest together form the two-second pause.
  function createLoop(element, segments) {
    const frames = [
      { ...segments[0].frames[0], offset: 0 },
      ...segments.flatMap(segment => segment.frames.map(frame => ({
        ...frame, offset: (segment.delay + frame.offset * segment.duration) * flowTimeScale / cycleDuration
      }))),
      { ...segments.at(-1).frames.at(-1), offset: 1 }
    ];
    const animation = element.animate(frames, { duration: cycleDuration, iterations: Infinity, easing: 'linear', fill: 'both' });
    animation.pause();
    animation.currentTime = 0;
    return animation;
  }
  // Each outline owns one timeline, including both frontend acknowledgements.
  const flowAnimations = [
    ...legs.map(leg => createLoop(leg.marker, [leg])),
    ...feedback.map((outline, node) => createLoop(outline, acknowledge.filter(step => step.node === node).map(step => ({
      ...step,
      frames: [
        { opacity: 0, offset: 0, easing: 'cubic-bezier(.4, 0, .6, 1)' },
        { opacity: 1, offset: .2 },
        { opacity: 1, offset: .6, easing: 'cubic-bezier(.4, 0, .6, 1)' },
        { opacity: 0, offset: 1 }
      ]
    }))))
  ];
  const flowState = { playing: false, inView: false, userPaused: false, printing: false, pageActive: false };
  const loopButton = document.createElement('button');
  loopButton.type = 'button';
  loopButton.className = 'sketch-playback';
  // Use the artwork as a native, keyboard-accessible playback control.
  for (const child of sketch.children) child.setAttribute('aria-hidden', 'true');
  sketch.removeAttribute('aria-hidden');
  svg.before(loopButton);
  loopButton.append(svg);
  loopButton.addEventListener('click', () => setLoopPaused(!flowState.userPaused));

  function setLoopPaused(paused) {
    flowState.userPaused = paused;
    syncLoop();
  }
  function syncLoop() {
    const label = flowState.userPaused ? 'Resume diagram animation' : 'Pause diagram animation';
    loopButton.setAttribute('aria-label', reducedMotion.matches ? 'System diagram' : label);
    loopButton.setAttribute('aria-hidden', String(reducedMotion.matches));
    loopButton.disabled = reducedMotion.matches;
    const playing = diagramReady && flowState.inView && flowState.pageActive && !flowState.userPaused && !flowState.printing && !document.hidden && !reducedMotion.matches;
    if (playing === flowState.playing) return;
    flowState.playing = playing;
    const startTime = document.timeline.currentTime;
    for (const animation of flowAnimations) {
      if (playing) {
        animation.currentTime = 0;
        animation.play();
        animation.startTime = startTime;
      } else {
        animation.pause();
        animation.currentTime = 0;
      }
    }
  }
  function refreshLoopVisibility() {
    const bounds = sketch.getBoundingClientRect();
    const visibleHeight = Math.min(bounds.bottom, window.innerHeight - 24) - Math.max(bounds.top, 0);
    flowState.inView = visibleHeight / bounds.height >= .45;
    syncLoop();
  }
  const flowObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      flowState.inView = entry.isIntersecting && entry.intersectionRatio >= .45;
      syncLoop();
    }
  }, { threshold: [0, .45], rootMargin: '0px 0px -24px 0px' });
  flowObserver.observe(sketch);
  refreshLoopVisibility();

  revealWhenReached(sketch, () => {
    enter(stages[0], { duration: 260, delay: 80, distance: 6 });
    enter(stages[1], { duration: 240, delay: 120, distance: 5 });
    enter(stages[2], { duration: 240, delay: 160, distance: 5 });
    enter(accents, { duration: 180, delay: 160, distance: 0 });
    enter(sketch.querySelector('.sketch-connector'), { duration: 180, delay: 180, distance: 0 });
    enter(bridge, { duration: 180, delay: 180, distance: 0 });
    enter(sketch.querySelector('.sketch-note-top'), { duration: 220, delay: 180, distance: 3 });
    enter(sketch.querySelector('.sketch-note-bottom'), { duration: 220, delay: 400, distance: 3 });
    diagramReady = true;
    refreshLoopVisibility();
  }, true, .45);

  const sections = document.querySelectorAll('.landing-about, .landing-tool-group, .lp-head, .lp-job, .lp-intro, .lp-writing__grid > div, .lp-newsletter__panel, .lp-ccards, .lp-sign');
  for (const element of sections) {
    revealWhenReached(element, () => {
      const toolDelay = element.matches('.landing-tool-group') && window.matchMedia('(min-width: 721px)').matches
        ? [...element.parentElement.children].indexOf(element) * 70 : 0;
      enter(element, { delay: toolDelay, duration: 480, distance: 12 });
    });
  }
})();
