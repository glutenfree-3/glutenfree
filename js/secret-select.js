(() => {
  const secret = {
    id: 'secret-select',
    command: ['Midori', 'Dai', 'Kotobuki', 'Sho', 'Tsukumo', 'Hiiro', 'Gaku'],
    artwork: {src: 'images/secret-select-group.webp', name: 'SECRET ART', code: '06'},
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
  const zoomButton = document.getElementById('secretZoomButton');
  const artwork = document.getElementById('secretArtwork');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'glutenfree:achievement:' + secret.id;
  let progress = 0;
  let revealTimer;
  const revealDelay = 540;
  const revealDuration = 260;
  let galleryAdded = false;

  const colorFor = character => character.name === 'Tsukumo' ? '#aeb7bf' : character.color;

  function addRewardToGallery() {
    if (galleryAdded) return;
    galleryAdded = true;
    appendGalleryArtwork(secret.artwork);
    galleryChannels.style.setProperty('--gallery-channel-count', galleryButtons.length);
  }

  function unlockReward() {
    try { localStorage.setItem(storageKey, 'true'); } catch {}
    if (galleryAdded) return;
    addRewardToGallery();
    document.dispatchEvent(new CustomEvent('site:secret-unlocked', {detail: {id: secret.id}}));
  }

  try {
    if (localStorage.getItem(storageKey) === 'true') addRewardToGallery();
  } catch {}

  for (const name of hueOrder) {
    const character = rosterByName.get(name);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'character-color-box';
    button.dataset.character = name.toLowerCase();
    button.setAttribute('aria-label', character.displayName);
    button.style.setProperty('--character-color', colorFor(character));
    button.addEventListener('click', () => selectCharacter(character.index - characterSelected));
    palette.append(button);
  }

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
    const label = document.createElement('figcaption');
    label.textContent = name;
    portrait.append(image);
    figure.append(portrait, label);
    secretRoster.append(figure);
  });

  function unlockAudioContext() {
    if (!sfxEnabled || bgm.muted || !bgm.volume || !(window.AudioContext || window.webkitAudioContext)) return;
    const context = AC();
    if (context.state !== 'running') context.resume().catch(() => {});
    return context;
  }

  function showSelect() {
    clearTimeout(revealTimer);
    skip.hidden = true;
    dialog.dataset.stage = 'select';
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
    if (characterScreen.hidden) navigate(1);
    cancelAnimationFrame(wheelFrame);
    wheelTurn = characterSelected;
    drawCharacterWheel(wheelTurn);
    const context = unlockAudioContext();
    art.hidden = true;
    screen.hidden = false;
    skip.hidden = false;
    dialog.dataset.stage = 'assembly';
    dialog.showModal();
    skip.focus({preventScroll: true});
    skip.onclick = () => {
      if (dialog.dataset.stage === 'assembly') revealPortraits(unlockAudioContext(), true);
      else showSelect();
    };
    if (motion.matches) revealPortraits(context, true);
    else revealTimer = setTimeout(() => revealPortraits(context), revealDelay);
  }

  characterRoster.addEventListener('character-select', event => {
    if (dialog.open || welcomeOverlays.some(overlay => !overlay.hidden) || document.querySelector('dialog:modal')) return;
    if (event.detail.name !== secret.command[progress]) {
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
  });

  view.addEventListener('click', async () => {
    if (dialog.dataset.stage !== 'select') return;
    dialog.dataset.stage = 'leaving';
    artwork.src = secret.artwork.src;
    if (!motion.matches) {
      const fade = screen.animate([{opacity: 1}, {opacity: 0}], {duration: 180, fill: 'forwards'});
      try { await fade.finished; } catch { return; }
    }
    if (!dialog.open || dialog.dataset.stage !== 'leaving') return;
    screen.hidden = true;
    screen.getAnimations().forEach(animation => animation.cancel());
    art.hidden = false;
    dialog.dataset.stage = 'art';
    zoomButton.focus();
  });

  const zoom = () => gfOpenArt(secret.artwork.src);
  zoomButton.addEventListener('click', zoom);
  document.getElementById('secretZoom').addEventListener('click', zoom);
  dialog.querySelectorAll('[data-secret-close]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('close', () => {
    clearTimeout(revealTimer);
    dialog.dataset.stage = '';
    screen.getAnimations().forEach(animation => animation.cancel());
    characterSlots[characterSelected].button.focus({preventScroll: true});
  });
})();
