(() => {
  const secret = {
    id: 'secret-select',
    command: ['Midori', 'Dai', 'Kotobuki', 'Sho', 'Tsukumo', 'Hiiro', 'Gaku'],
    preview: 'images/secret-art/preview.webp?v=collage-quick',
    tones: [523, 659, 784, 988, 1319]
  };
  // The palette runs from lime through cool hues, then around to the warm hues.
  const hueOrder = ['Midori', 'Hiiro', 'Tsukumo', 'Sho', 'Gaku', 'Dai', 'Kotobuki'];
  // Heights from the reference sheet. Measure Hiiro to the top of the hair, excluding the ears.
  const lineupHeights = {Midori: 178, Dai: 192, Kotobuki: 183, Sho: 172, Tsukumo: 203, Hiiro: 178, Gaku: 203};
  const lineupBounds = {...standingArtBounds, Hiiro: [36, 1216], Gaku: [2, 1216]};
  const tallestCharacter = Math.max(...Object.values(lineupHeights));
  const standingCanvasHeight = 1216;
  const rosterByName = new Map(characters.map((character, index) => [character.name, {...character, index}]));
  const palette = document.getElementById('characterColorBoxes');
  const dialog = document.getElementById('secretSelect');
  const screen = document.getElementById('secretScreen');
  const art = document.getElementById('secretArt');
  const heading = document.getElementById('secretHeading');
  const skip = document.getElementById('secretSkip');
  const view = document.getElementById('secretView');
  const viewRun = document.getElementById('secretViewRun');
  const race = document.getElementById('secretRace');
  const raceTrack = document.getElementById('secretRaceTrack');
  const racePause = document.getElementById('secretRacePause');
  const raceSources = secret.command.map(name => 'images/characters/gallery/' + name.toLowerCase() + '.webp');
  const zoomButton = document.getElementById('secretZoomButton');
  const artBack = document.getElementById('secretArtBack');
  const artSkip = document.getElementById('secretArtSkip');
  const artwork = document.getElementById('secretArtwork');
  // Space the seated portraits around the center. Entries animate on a separate layer.
  const artPortraits = [
    {name: 'dai', x: 27.5, y: 26, size: 21, turn: -9, layer: 1,
      delay: 420, duration: 365, from: [-110, -100, .92], beats: [[.77, 10, 7], [.9, -2, -1]],
      easing: 'cubic-bezier(.2,.7,.21,1)', idle: 4300, drift: -2.3},
    {name: 'sho', x: 84, y: 54, size: 24.5, turn: 6, layer: 5,
      delay: 690, duration: 430, from: [112, 0, .89], beats: [[.71, -10, -7], [.88, 3, 3]],
      easing: 'cubic-bezier(.22,.68,.3,1)', idle: 5000, drift: -2.7},
    {name: 'hiiro', x: 50.5, y: 26, size: 20, turn: 5, layer: 2,
      delay: 960, duration: 420, from: [0, -110, 1], fromTurn: 180, beats: [[.58, 0, -18, 180], [.9, 0, 3]],
      easing: 'cubic-bezier(.23,.7,.43,1)', idle: 4600, drift: 2.3},
    {name: 'kotobuki', x: 65.5, y: 74, size: 21.5, turn: 6, layer: 7,
      delay: 1230, duration: 480, from: [112, 100, 1], beats: [],
      easing: 'cubic-bezier(.25,.64,.3,1)', idle: 6150, drift: -1.6},
    {name: 'tsukumo', x: 15, y: 55, size: 22, turn: -8, layer: 4,
      delay: 1500, duration: 550, from: [-112, 0, .96], beats: [[.7, -12, -5]],
      easing: 'cubic-bezier(.21,.73,.42,1)', idle: 6800, drift: -3},
    {name: 'gaku', x: 73, y: 26, size: 21, turn: 8, layer: 3,
      delay: 1770, duration: 350, from: [112, -100, 1.06], beats: [[.85, -4, 5]],
      easing: 'cubic-bezier(.4,.13,.73,.86)', idle: 5300, drift: -1.9, impact: true},
    {name: 'midori', x: 35, y: 74.5, size: 21.5, turn: -5, layer: 6,
      delay: 2280, duration: 560, from: [0, 113, 1], beats: [[.84, 0, 6]],
      easing: 'cubic-bezier(.36,.08,.35,1)', idle: 7200, drift: -1.7}
  ];
  const portraits = [];
  const completionTones = [784, 988, 1175, 1568];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'glutenfree:achievement:' + secret.id;
  let progress = 0;
  let revealTimer;
  const revealDelay = 540;
  const revealDuration = 260;
  let rewardUnlocked = false;
  let artReady;
  let raceReady;
  let activeReward;
  let artRun;

  const colorFor = character => character.name === 'Tsukumo' ? '#aeb7bf' : character.color;

  function unlockReward() {
    if (rewardUnlocked) return;
    rewardUnlocked = true;
    try { localStorage.setItem(storageKey, 'true'); } catch {}
    document.dispatchEvent(new CustomEvent('site:secret-unlocked', {detail: {id: secret.id}}));
  }

  try { rewardUnlocked = localStorage.getItem(storageKey) === 'true'; } catch {}

  for (const name of hueOrder) {
    const character = rosterByName.get(name);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'character-color-box';
    button.dataset.character = name.toLowerCase();
    button.setAttribute('aria-label', character.displayName);
    button.style.setProperty('--character-color', colorFor(character));
    button.addEventListener('click', () => {
      selectCharacter(character.index - characterSelected);
      playInterfaceSound('click');
      enterColor(character.name);
    });
    palette.append(button);
  }
  const dummy = document.createElement('span');
  dummy.className = 'character-color-box character-color-box--dummy';
  dummy.setAttribute('aria-hidden', 'true');
  palette.append(dummy);

  const secretRoster = document.getElementById('secretRoster');
  secret.command.forEach((name, index) => {
    const character = rosterByName.get(name);
    const color = colorFor(character);
    const figure = document.createElement('figure');
    figure.dataset.character = name.toLowerCase();
    figure.style.setProperty('--cast-color', color);
    figure.style.setProperty('--silhouette-delay', (index * 58) + 'ms');
    const portrait = document.createElement('div');
    portrait.className = 'secret-portrait';
    const image = document.createElement('img');
    image.alt = '';
    const source = characterSlots[character.index].standingSrc;
    image.src = source;
    portrait.style.setProperty('--portrait-mask', 'url(' + JSON.stringify(image.src) + ')');
    image.draggable = false;
    image.loading = 'lazy';
    const [crown, sole] = lineupBounds[name];
    const scale = (lineupHeights[name] / tallestCharacter) * (standingCanvasHeight / (sole - crown));
    portrait.style.setProperty('--lineup-scale', scale);
    portrait.style.setProperty('--lineup-offset', ((standingCanvasHeight - sole) * scale / standingCanvasHeight * 100) + '%');
    figure.setAttribute('aria-label', name);
    portrait.append(image);
    figure.append(portrait);
    secretRoster.append(figure);
  });

  function activateSecretAudio() {
    if (!sfxEnabled || bgm.muted || !bgm.volume || !(window.AudioContext || window.webkitAudioContext)) return;
    const context = AC();
    if (context.state !== 'running') context.resume().catch(() => {});
    return context;
  }

  function showSelect() {
    clearTimeout(revealTimer);
    skip.hidden = true;
    dialog.dataset.stage = 'select';
    artReady ??= prepareArt();
    heading.focus({preventScroll: true});
  }

  function revealPortraits(context, immediate = false) {
    clearTimeout(revealTimer);
    if (!dialog.open || dialog.dataset.stage !== 'assembly') return;
    if (context) {
      const play = () => {
        if (dialog.open && !bgm.muted && bgm.volume) {
          playMenuTones(context, secret.tones, .07, .16, .09 * bgm.volume);
        }
      };
      if (context.state === 'running') play();
      else context.resume().then(play).catch(() => {});
    }
    if (immediate) {
      showSelect();
      return;
    }
    dialog.dataset.stage = 'reveal';
    revealTimer = setTimeout(showSelect, revealDuration);
  }

  function openSecret() {
    unlockReward();
    if (activeSection !== 'characters') navigate('#characters');
    cancelAnimationFrame(wheelFrame);
    wheelTurn = characterSelected;
    drawCharacterWheel(wheelTurn);
    const context = activateSecretAudio();
    art.hidden = true;
    screen.hidden = false;
    skip.hidden = false;
    dialog.dataset.stage = 'assembly';
    dialog.showModal();
    skip.focus({preventScroll: true});
    skip.onclick = () => {
      if (dialog.dataset.stage === 'assembly') revealPortraits(activateSecretAudio(), true);
      else showSelect();
    };
    if (motion.matches) revealPortraits(context, true);
    else revealTimer = setTimeout(() => revealPortraits(context), revealDelay);
  }

  function enterColor(name) {
    if (dialog.open || extraWorldOverlays.some(overlay => !overlay.hidden) || document.querySelector('dialog:modal')) return;
    if (name !== secret.command[progress]) {
      progress = 0;
      return;
    }
    if (progress === 0) {
      for (const image of secretRoster.querySelectorAll('img')) image.loading = 'eager';
    }
    if (++progress === secret.command.length) {
      progress = 0;
      openSecret();
    }
  }

  function prepareArt() {
    const images = artPortraits.map((portrait, index) => {
      const {name, x, y, size, turn, layer, idle, drift} = portrait;
      const placement = document.createElement('div');
      placement.className = 'secret-art-placement';
      placement.dataset.character = name;
      const character = characters.find(entry => entry.name.toLowerCase() === name);
      placement.style.setProperty('--sticker-color', colorFor(character));
      for (const [property, value] of Object.entries({x, y, size})) {
        placement.style.setProperty('--' + property, value + '%');
      }
      placement.style.setProperty('--turn', turn + 'deg');
      placement.style.zIndex = layer;
      const entry = document.createElement('div');
      entry.className = 'secret-art-entry';
      const image = document.createElement('img');
      image.src = 'images/secret-art/' + name + '.webp?v=collage-quick';
      image.alt = '';
      image.draggable = false;
      image.style.setProperty('--idle-duration', idle + 'ms');
      image.style.setProperty('--idle-phase', (-index * 230) + 'ms');
      image.style.setProperty('--idle-drift', drift + 'px');
      entry.append(image);
      placement.append(entry);
      artwork.prepend(placement);
      portraits.push({portrait, entry});
      return image;
    });
    return Promise.allSettled(images.map(image => image.decode()));
  }

  function stopArtAnimation() {
    const run = artRun;
    artRun = undefined;
    if (run) run.animations.forEach(animation => animation.cancel());
  }

  function finishArtAnimation(run) {
    if (artRun !== run || !dialog.open || dialog.dataset.stage !== 'art') return;
    art.dataset.motion = 'complete';
    const restoreFocus = document.activeElement === artSkip;
    stopArtAnimation();
    artSkip.hidden = true;
    zoomButton.hidden = false;
    if (restoreFocus) zoomButton.focus({preventScroll: true});
    if (run.context) {
      const play = () => {
        if (dialog.open && dialog.dataset.stage === 'art' && art.dataset.motion === 'complete' && !bgm.muted && bgm.volume) {
          playMenuTones(run.context, completionTones, .055, .13, .072 * bgm.volume);
        }
      };
      if (run.context.state === 'running') play();
      else run.context.resume().then(play).catch(() => {});
    }
  }

  function startArtAnimation(context) {
    const run = {animations: [], context};
    artRun = run;
    if (motion.matches) {
      finishArtAnimation(run);
      return;
    }
    artSkip.hidden = false;
    zoomButton.hidden = true;
    run.animations.push(artwork.querySelector('.secret-thanks').animate(
      [{opacity: 0}, {opacity: 1}], {delay: 100, duration: 280, easing: 'ease-out', fill: 'both'}
    ));

    for (const {portrait, entry} of portraits) {
      const {delay, duration, from: [x, y, scale], fromTurn = 0, beats, easing, impact} = portrait;
      const keyframes = [
        {offset: 0, opacity: 0, transform: 'translate(' + x + 'vw, ' + y + 'svh) rotate(' + fromTurn + 'deg) scale(' + scale + ')'},
        {offset: .2, opacity: 1},
        ...beats.map(([offset, dx, dy, turn = 0]) => ({offset, transform: 'translate(' + dx + 'px, ' + dy + 'px) rotate(' + turn + 'deg)'})),
        {offset: 1, opacity: 1, transform: 'translate(0, 0)'}
      ];
      run.animations.push(entry.animate(keyframes, {delay, duration, easing, fill: 'both'}));
      if (impact) {
        run.animations.push(artwork.animate([
          {transform: 'translateX(0)'},
          {transform: 'translateX(3px)'},
          {transform: 'translateX(-2px)'},
          {transform: 'translateX(1px)'},
          {transform: 'translateX(0)'}
        ], {delay: delay + duration, duration: 145, easing: 'ease-out'}));
      }
    }
    Promise.allSettled(run.animations.map(animation => animation.finished)).then(() => finishArtAnimation(run));
  }

  function prepareRace() {
    const images = secret.command.map((name, index) => {
      const runner = document.createElement('li');
      const character = rosterByName.get(name);
      runner.dataset.character = name.toLowerCase();
      runner.style.setProperty('--runner-accent', colorFor(character));
      runner.style.setProperty('--runner-phase', (-83 * index) + 'ms');
      const image = document.createElement('img');
      image.src = raceSources[index];
      image.alt = character.displayName + 'とミニ眷属';
      image.draggable = false;
      runner.append(image);
      raceTrack.append(runner);
      return image;
    });
    return Promise.allSettled(images.map(image => image.decode()));
  }

  async function openArt(reward) {
    if (dialog.dataset.stage !== 'select') return;
    dialog.dataset.stage = 'leaving';
    playInterfaceSound('open');
    const context = reward === '1' ? activateSecretAudio() : undefined;
    if (reward === '1') await artReady;
    else await (raceReady ??= prepareRace());
    if (!dialog.open || dialog.dataset.stage !== 'leaving') return;
    if (!motion.matches) {
      const fade = screen.animate([{opacity: 1}, {opacity: 0}], {duration: 180, fill: 'forwards'});
      try { await fade.finished; } catch { return; }
    }
    if (!dialog.open || dialog.dataset.stage !== 'leaving') return;
    screen.hidden = true;
    screen.getAnimations().forEach(animation => animation.cancel());
    activeReward = reward;
    art.dataset.reward = reward;
    art.setAttribute('aria-label', 'SECRET ART ' + reward);
    art.dataset.motion = reward === '1' ? 'entering' : 'complete';
    art.hidden = false;
    artwork.hidden = reward !== '1';
    race.hidden = reward !== '2';
    race.removeAttribute('data-paused');
    racePause.hidden = reward !== '2' || motion.matches;
    racePause.textContent = 'Ⅱ';
    racePause.setAttribute('aria-label', '走る動きを一時停止');
    artSkip.hidden = true;
    zoomButton.hidden = false;
    dialog.dataset.stage = 'art';
    artBack.focus({preventScroll: true});
    if (reward === '1') startArtAnimation(context);
  }

  view.addEventListener('click', () => openArt('1'));
  viewRun.addEventListener('click', () => openArt('2'));
  racePause.addEventListener('click', () => {
    const paused = race.toggleAttribute('data-paused');
    playInterfaceSound(paused ? 'off' : 'on');
    racePause.textContent = paused ? '▶︎' : 'Ⅱ';
    racePause.setAttribute('aria-label', paused ? '走る動きを再開' : '走る動きを一時停止');
  });
  zoomButton.addEventListener('click', () => {
    if (activeReward === '2') {
      gfOpenArtSequence(raceSources, 0, zoomButton);
      return;
    }
    const source = matchMedia('(orientation: portrait)').matches
      ? 'images/secret-art/preview-portrait.webp?v=collage-quick'
      : secret.preview;
    gfOpenArt(source);
  });

  function backToSelect() {
    playInterfaceSound('close');
    stopArtAnimation();
    race.hidden = true;
    art.hidden = true;
    screen.hidden = false;
    showSelect();
    (activeReward === '2' ? viewRun : view).focus({preventScroll: true});
  }

  artSkip.addEventListener('click', () => {
    if (artRun) finishArtAnimation(artRun);
  });
  motion.addEventListener('change', () => {
    if (activeReward === '2') racePause.hidden = motion.matches;
    if (motion.matches && artRun) finishArtAnimation(artRun);
  });
  artBack.addEventListener('click', backToSelect);
  dialog.addEventListener('cancel', event => {
    if (dialog.dataset.stage === 'art') {
      event.preventDefault();
      backToSelect();
    }
  });
  dialog.querySelectorAll('[data-secret-close]').forEach(button => {
    button.addEventListener('click', () => {
      playInterfaceSound('close');
      dialog.close();
    });
  });
  dialog.addEventListener('close', () => {
    clearTimeout(revealTimer);
    stopArtAnimation();
    dialog.dataset.stage = '';
    screen.getAnimations().forEach(animation => animation.cancel());
    characterSlots[characterSelected].button.focus({preventScroll: true});
  });
})();
