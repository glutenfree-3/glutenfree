(() => {
  const secret = {
    id: 'secret-select',
    command: ['Midori', 'Dai', 'Kotobuki', 'Sho', 'Tsukumo', 'Hiiro', 'Gaku'],
    artwork: {src: 'images/secret-select-group.webp', name: 'SECRET ART', code: '06'},
    quote: '「……へぇ。ちゃんと聴いてたんだ。」',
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
  const boot = document.getElementById('secretBoot');
  const screen = document.getElementById('secretScreen');
  const art = document.getElementById('secretArt');
  const heading = document.getElementById('secretHeading');
  const signal = document.getElementById('secretSignal');
  const skip = document.getElementById('secretSkip');
  const view = document.getElementById('secretView');
  const zoomButton = document.getElementById('secretZoomButton');
  const artwork = document.getElementById('secretArtwork');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'glutenfree:achievement:' + secret.id;
  let progress = 0;
  let bootTimer;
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
    figure.style.setProperty('--cast-color', color);
    const image = document.createElement('img');
    image.alt = '';
    image.src = characterSlots[character.index].standingSrc;
    image.draggable = false;
    image.loading = 'lazy';
    const [crown, sole] = lineupBounds[name];
    const scale = (lineupHeights[name] / tallestCharacter) * (standingCanvasHeight / (sole - crown));
    image.style.setProperty('--lineup-scale', scale);
    image.style.setProperty('--lineup-offset', ((standingCanvasHeight - sole) * scale / standingCanvasHeight * 100) + '%');
    const label = document.createElement('figcaption');
    label.textContent = name;
    figure.append(image, label);
    secretRoster.append(figure);

    const light = document.createElement('span');
    light.style.setProperty('--signal-color', color);
    light.style.setProperty('--signal-delay', (140 + index * 42) + 'ms');
    signal.append(light);
  });
  document.getElementById('secretQuote').textContent = secret.quote;

  function playUnlockSound() {
    if (!sfxEnabled || bgm.muted || !bgm.volume || !(window.AudioContext || window.webkitAudioContext)) return;
    const context = AC();
    const play = () => {
      if (!bgm.muted && bgm.volume) {
        playMenuTones(context, secret.tones, .07, .16, .09 * bgm.volume, motion.matches ? 0 : .22);
      }
    };
    if (context.state === 'running') play();
    else context.resume().then(play).catch(() => {});
  }

  function showSelect() {
    clearTimeout(bootTimer);
    boot.hidden = true;
    screen.hidden = false;
    dialog.dataset.stage = 'select';
    heading.focus();
  }

  function openSecret() {
    unlockReward();
    if (characterScreen.hidden) navigate(1);
    cancelAnimationFrame(wheelFrame);
    wheelTurn = characterSelected;
    drawCharacterWheel(wheelTurn);
    art.hidden = true;
    screen.hidden = true;
    boot.hidden = false;
    dialog.dataset.stage = 'boot';
    dialog.showModal();
    skip.focus();
    playUnlockSound();
    if (motion.matches) showSelect();
    else bootTimer = setTimeout(showSelect, 850);
  }

  characterRoster.addEventListener('character-select', event => {
    if (dialog.open || welcomeOverlays.some(overlay => !overlay.hidden) || document.querySelector('dialog:modal')) return;
    if (event.detail.name !== secret.command[progress]) {
      progress = 0;
      return;
    }
    if (++progress === secret.command.length) {
      progress = 0;
      openSecret();
    }
  });

  skip.addEventListener('click', showSelect);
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
    clearTimeout(bootTimer);
    dialog.dataset.stage = '';
    screen.getAnimations().forEach(animation => animation.cancel());
    characterSlots[characterSelected].button.focus({preventScroll: true});
  });
})();
