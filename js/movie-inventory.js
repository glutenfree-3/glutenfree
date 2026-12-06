const movieItems = [
  {
    id: 'double-stack-attack',
    title: 'DOUBLE STACK ATTACK!',
    character: 'Midori',
    accentColor: '',
    youtubeId: '9DevioS94M4',
    thumbnail: 'images/visual-03.png?v=clean-rgb',
    icon: '▶',
    genre: '',
    description: '',
    creatorNote: '',
    locked: false,
    unlockCondition: null,
    isNew: false,
    sortOrder: 1
  },
  {
    id: 'click-click-bang',
    title: 'Click,click,bang!',
    character: 'Kotobuki',
    accentColor: '',
    youtubeId: 'Rfj0EUsY1zw',
    thumbnail: '',
    icon: '♠',
    genre: 'ELECTRO SWING',
    description: '',
    creatorNote: '',
    locked: false,
    unlockCondition: null,
    isNew: false,
    sortOrder: 2
  }
];

function createMovieInventory(root, {characters, startMovieAudio, endMovieAudio, playEffect}) {
  const field = id => root.querySelector('#' + id);
  const slots = field('movieSlots');
  const count = field('movieInventoryCount');
  const detail = field('movieDetail');
  const preview = field('moviePreview');
  const previewPlay = field('moviePreviewPlay');
  const cover = field('movieCover');
  const frameHost = field('movieFrame');
  const use = field('movieUse');
  const closeButton = field('movieClose');
  const source = field('movieSource');
  const feedback = field('movieFeedback');
  const note = field('movieCreatorNote');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const roster = new Map(characters.map(character => [character.name, character]));
  const items = movieItems.map(item => ({...item})).sort((a, b) => a.sortOrder - b.sortOrder);
  let buttons;
  let selectedIndex = 0;
  let playback = null;
  let youtubeAPI;

  const twoDigits = value => String(value).padStart(2, '0');
  const isLocked = item => item.locked || !item.youtubeId;
  const externalURL = item => 'https://www.youtube.com/watch?v=' + encodeURIComponent(item.youtubeId);
  const portraitURL = item => roster.has(item.character)
    ? 'images/characters/' + item.character.toLowerCase() + '.png?v=standing-art'
    : '';

  function setCover(image, item, container) {
    const fallback = portraitURL(item);
    container.removeAttribute('data-portrait');
    image.hidden = false;
    image.onerror = () => {
      image.onerror = null;
      if (fallback) {
        container.setAttribute('data-portrait', '');
        image.onerror = () => { image.hidden = true; };
        image.src = fallback;
      } else {
        image.hidden = true;
      }
    };
    image.src = item.thumbnail || 'https://i.ytimg.com/vi/' + encodeURIComponent(item.youtubeId) + '/hqdefault.jpg';
  }

  function renderSlots() {
    count.textContent = 'ITEMS ' + twoDigits(items.filter(item => !isLocked(item)).length) + ' / ' + twoDigits(items.length);
    buttons = items.map((item, index) => {
      const button = document.createElement('button');
      button.className = 'movie-slot';
      button.type = 'button';
      button.dataset.movieId = item.id;
      const art = document.createElement('span');
      art.className = 'movie-slot-art';
      art.setAttribute('aria-hidden', 'true');
      const info = document.createElement('span');
      info.className = 'movie-slot-info';
      const number = document.createElement('span');
      number.className = 'movie-slot-index';
      number.textContent = twoDigits(index + 1);
      const name = document.createElement('span');
      name.className = 'movie-slot-title';
      name.textContent = isLocked(item) ? '???' : item.title;
      info.append(number, name);

      if (isLocked(item)) {
        const lock = document.createElement('span');
        lock.className = 'movie-slot-lock';
        art.append(lock);
      } else {
        const icon = document.createElement('span');
        icon.textContent = item.icon || '▶';
        const image = document.createElement('img');
        image.alt = '';
        image.loading = 'lazy';
        art.append(icon, image);
        setCover(image, item, button);
      }

      if (isLocked(item) || item.isNew) {
        const state = document.createElement('span');
        state.className = 'movie-slot-state';
        state.textContent = isLocked(item) ? 'LOCKED' : 'NEW';
        info.append(state);
      }
      button.append(art, info);
      button.addEventListener('click', () => {
        if (index === selectedIndex) return;
        select(index, true);
        playEffect();
      });
      return button;
    });
    slots.replaceChildren(...buttons);
  }

  function setFeedback(message = '') {
    feedback.textContent = message;
    feedback.hidden = !message;
  }

  function setOptional(element, text) {
    element.textContent = text || '';
    element.hidden = !text?.trim();
  }

  function animateSelection(locked) {
    if (motion.matches || !preview.animate) return;
    const headline = field('movieItemTitle');
    for (const surface of [cover, headline, preview.querySelector('.movie-preview-lock')]) {
      surface.getAnimations().forEach(animation => animation.cancel());
    }
    if (locked) {
      preview.querySelector('.movie-preview-lock').animate([
        {translate: '0'}, {translate: '-3px'}, {translate: '3px'}, {translate: '0'}
      ], {duration: 220, easing: 'steps(4, end)'});
      headline.animate([{opacity: .4}, {opacity: 1}], {duration: 180, easing: 'steps(4, end)'});
    } else {
      cover.animate([{opacity: .25}, {opacity: 1}], {duration: 180});
      headline.animate([{opacity: .35, translate: '0 3px'}, {opacity: 1, translate: '0'}], {duration: 220, delay: 35, fill: 'backwards'});
    }
  }

  function keepVisible(button) {
    const bounds = slots.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    if (item.left < bounds.left) slots.scrollLeft += item.left - bounds.left;
    else if (item.right > bounds.right) slots.scrollLeft += item.right - bounds.right;
    if (item.top < bounds.top) slots.scrollTop += item.top - bounds.top;
    else if (item.bottom > bounds.bottom) slots.scrollTop += item.bottom - bounds.bottom;
  }

  function select(index, animate = false) {
    stopMovie();
    setFeedback();
    selectedIndex = index;
    const item = items[index];
    const locked = isLocked(item);
    const character = roster.get(item.character);
    detail.style.setProperty('--movie-accent', locked ? 'var(--inventory)' : item.accentColor || character?.color || 'var(--inventory)');
    preview.toggleAttribute('data-locked', locked);
    preview.removeAttribute('data-portrait');
    field('movieItemTitle').textContent = locked ? 'UNKNOWN ITEM' : item.title;
    field('movieItemNumber').textContent = 'ITEM ' + twoDigits(index + 1);
    setOptional(field('movieCharacter'), locked ? '' : character?.displayName);
    setOptional(field('movieGenre'), locked ? '' : item.genre);
    setOptional(field('movieDescription'), locked ? '' : item.description);
    setOptional(field('movieNoteText'), locked ? '' : item.creatorNote);
    note.hidden = field('movieNoteText').hidden;
    field('movieAccess').hidden = !locked;
    previewPlay.hidden = locked;
    use.disabled = locked;
    source.hidden = locked;
    if (locked) {
      cover.onerror = null;
      cover.hidden = true;
      cover.removeAttribute('src');
      source.removeAttribute('href');
    } else {
      setCover(cover, item, preview);
      source.href = externalURL(item);
    }
    buttons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.setAttribute('aria-pressed', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    if (animate) {
      keepVisible(buttons[index]);
      animateSelection(locked);
    }
  }

  function loadYouTubeAPI() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (youtubeAPI) return youtubeAPI;
    youtubeAPI = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      const previousReady = window.onYouTubeIframeAPIReady;
      const fail = () => {
        clearTimeout(timeout);
        window.onYouTubeIframeAPIReady = previousReady;
        script.remove();
        reject(new Error('YouTube IFrame API unavailable'));
      };
      const timeout = setTimeout(fail, 9000);
      script.onerror = fail;
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(timeout);
        window.onYouTubeIframeAPIReady = previousReady;
        resolve(window.YT);
        previousReady?.();
      };
      document.head.append(script);
    }).catch(error => {
      youtubeAPI = undefined;
      throw error;
    });
    return youtubeAPI;
  }

  function stopMovie({message = '', restoreFocus = false} = {}) {
    if (!playback) return;
    const session = playback;
    playback = null;
    clearTimeout(session.timeout);
    session.player?.destroy();
    frameHost.replaceChildren();
    closeButton.hidden = true;
    use.hidden = false;
    previewPlay.hidden = false;
    cover.hidden = false;
    setFeedback(message);
    endMovieAudio();
    if (restoreFocus)session.trigger.focus({preventScroll: true});
  }

  function beginMovie(trigger) {
    const item = items[selectedIndex];
    if (isLocked(item) || playback) return;
    const frame = document.createElement('iframe');
    const params = new URLSearchParams({
      autoplay: '1',
      playsinline: '1',
      enablejsapi: '1',
      origin: location.origin
    });
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(item.youtubeId) + '?' + params;
    frame.title = item.title + '（YouTube）';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    const fail = () => {
      if (playback === session)stopMovie({message: '埋め込みで再生できませんでした。「YouTubeで見る」から視聴できます。', restoreFocus: true});
    };
    const session = {trigger, timeout: setTimeout(fail, 12000)};
    playback = session;
    playEffect();
    startMovieAudio();
    setFeedback('動画を読み込み中…');
    previewPlay.hidden = true;
    cover.hidden = true;
    use.hidden = true;
    closeButton.hidden = false;
    frameHost.replaceChildren(frame);
    closeButton.focus({preventScroll: true});
    loadYouTubeAPI().then(api => {
      if (playback !== session) return;
      session.player = new api.Player(frame, {
        events: {
          onReady() {
            if (playback !== session) return;
            clearTimeout(session.timeout);
            setFeedback();
          },
          onStateChange(event) {
            if (playback !== session) return;
            if (event.data === 0) stopMovie({restoreFocus: true});
            if (event.data === 1) setFeedback();
          },
          onAutoplayBlocked() {
            if (playback === session)setFeedback('動画内の再生ボタンを押してください。');
          },
          onError: fail
        }
      });
    }).catch(fail);
  }

  use.addEventListener('click', () => beginMovie(use));
  previewPlay.addEventListener('click', () => beginMovie(previewPlay));
  closeButton.addEventListener('click', () => stopMovie({restoreFocus: true}));
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && playback) {
      event.preventDefault();
      stopMovie({restoreFocus: true});
      return;
    }
    if (!slots.contains(event.target) || event.altKey || event.ctrlKey || event.metaKey) return;
    const offsets = {ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1};
    const last = items.length - 1;
    let index;
    if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = last;
    else if (Object.hasOwn(offsets, event.key)) index = Math.max(0, Math.min(last, selectedIndex + offsets[event.key]));
    else return;
    event.preventDefault();
    if (index === selectedIndex) return;
    select(index, true);
    buttons[index].focus({preventScroll: true});
    playEffect();
  });

  renderSlots();
  select(0);

  return {
    close: stopMovie,
    // A future unlock can supply the media after resolving the item's condition.
    unlock(id, media) {
      const index = items.findIndex(item => item.id === id);
      if (index < 0 || !items[index].locked || !media.youtubeId) return false;
      items[index] = {...items[index], ...media, id, locked: false, isNew: true};
      renderSlots();
      select(index, true);
      setFeedback('NEW ITEM GET!');
      if (!motion.matches && detail.animate) {
        detail.animate([{boxShadow: '0 0 22px var(--movie-accent)'}, {boxShadow: '0 0 0 transparent'}], {duration: 260});
      }
      return true;
    }
  };
}
