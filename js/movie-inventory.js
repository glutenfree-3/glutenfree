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
  const expand = field('movieExpand');
  const collapse = field('movieCollapse');
  const expandedControls = field('movieExpandedControls');
  const source = field('movieSource');
  const extras = field('movieExtras');
  const extrasStatus = field('movieExtrasStatus');
  const extrasArtwork = field('movieExtrasArtwork');
  const feedback = field('movieFeedback');
  const note = field('movieCreatorNote');
  const noteText = field('movieNoteText');
  const noteHeading = note.querySelector('h4');
  const originalNoteHeading = noteHeading.textContent;
  const originalNoteLang = noteHeading.lang;
  let takeover;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const roster = new Map(characters.map(character => [character.name, character]));
  let items = [];
  let buttons;
  let selectedIndex = 0;
  let playback = null;
  let youtubeAPI;
  let extrasRequest;
  let expandedPosition;
  const backgroundElements = [];

  const twoDigits = value => String(value).padStart(2, '0');
  const isLocked = item => item.locked || (!item.youtubeId && !item.videoParts && !item.comingSoon);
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
    count.textContent = 'ITEMS ' + twoDigits(items.filter(item => !isLocked(item) && !item.comingSoon).length) + ' / ' + twoDigits(items.length);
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

      if (isLocked(item) || item.isNew || item.comingSoon) {
        const state = document.createElement('span');
        state.className = 'movie-slot-state';
        state.textContent = isLocked(item) ? 'LOCKED' : item.comingSoon ? '準備中' : 'NEW';
        info.append(state);
      }
      button.append(art, info);
      button.addEventListener('click', () => {
        if (index === selectedIndex) return;
        const direction = index < selectedIndex ? 'previous' : 'next';
        select(index, true);
        playEffect(isLocked(item) ? 'locked' : direction);
      });
      return button;
    });
    slots.replaceChildren(...buttons);
  }

  function setFeedback(message = '') {
    feedback.textContent = message;
    feedback.toggleAttribute('data-jack-loading', message === '動画を読み込み中…');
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

  function updateCreatorNote(item) {
    noteHeading.textContent = takeover?.heading ?? originalNoteHeading;
    noteHeading.lang = takeover ? 'ja' : originalNoteLang;
    setOptional(noteText, !item || isLocked(item) ? '' :
      takeover ? (takeover.notes[item.id] ?? takeover.fallback) : item.creatorNote);
    note.hidden = noteText.hidden;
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
    updateCreatorNote(item);
    field('movieAccess').hidden = !locked;
    const pending = !!item.comingSoon;
    previewPlay.hidden = locked || pending;
    use.disabled = locked || pending;
    use.hidden = pending;
    field("moviePending").hidden = !pending;
    source.hidden = locked || pending || !!item.videoParts;
    extras.hidden = locked;
    if (locked) extrasArtwork.replaceChildren();
    if (locked) {
      cover.onerror = null;
      cover.hidden = true;
      cover.removeAttribute('src');
      source.removeAttribute('href');
    } else {
      setCover(cover, item, preview);
      if (pending || item.videoParts) source.removeAttribute('href');
      else source.href = externalURL(item);
    }
    if (!locked) renderExtras();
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

  async function renderExtras() {
    const item = items[selectedIndex];
    if (!item || isLocked(item)) return;
    extrasArtwork.replaceChildren();
    extrasStatus.hidden = false;
    extrasStatus.textContent = '制作素材を読み込み中…';
    extrasStatus.setAttribute('data-jack-loading','');
    extrasRequest ??= fetch('data/movie-extras.json', {cache: 'no-cache'})
      .then(response => {
        if (!response.ok) throw new Error('Movie extras unavailable');
        return response.json();
      })
      .catch(error => {
        extrasRequest = undefined;
        throw error;
      });
    try {
      const [artwork, order] = await Promise.all([extrasRequest, gfArtworkOrder.load().catch(() => ({}))]);
      if (extras.hidden || items[selectedIndex] !== item) return;
      const assets = artwork.filter(asset => asset?.movie === item.id &&
        typeof asset.src === 'string' && /^images\/movie-extras\/[^/?#]+\.png$/.test(asset.src));
      const sources = gfArtworkOrder.arrange(assets, order['movie:' + item.id]).map(({src}) => src);
      const tiles = sources.map((src, index) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'movie-extra-art';
        tile.setAttribute('aria-label', '制作素材 ' + (index + 1) + ' を拡大');
        const image = document.createElement('img');
        image.src = src;
        image.alt = '';
        image.loading = 'lazy';
        image.draggable = false;
        tile.append(image);
        const joker = window.jokerJack?.matchesCard(src);
        if (joker) {
          tile.setAttribute('aria-label', '翡彩のカード');
          tile.setAttribute('data-joker-card', '');
        }
        tile.addEventListener('click', () => {
          if (joker) window.jokerJack.open(tile, src);
          else gfOpenArtSequence(sources, index, tile);
        });
        return tile;
      });
      extrasArtwork.replaceChildren(...tiles);
      extrasStatus.hidden = tiles.length > 0;
      extrasStatus.removeAttribute('data-jack-loading');
      extrasStatus.textContent = tiles.length ? '' : 'この動画の制作素材は準備中です。';
    } catch {
      if (!extras.hidden && items[selectedIndex] === item) {
        extrasStatus.removeAttribute('data-jack-loading');
        extrasStatus.textContent = '制作素材を読み込めませんでした。動画を選び直すか、ページを再読み込みしてください。';
      }
    }
  }

  let extrasDrag;
  let ignoreExtrasClick = false;
  extrasArtwork.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    ignoreExtrasClick = false;
    if (!event.target.closest('.movie-extra-art') || extrasArtwork.scrollWidth <= extrasArtwork.clientWidth) return;
    extrasDrag = {id: event.pointerId, start: event.clientX, left: extrasArtwork.scrollLeft, moving: false};
  });
  extrasArtwork.addEventListener('pointermove', event => {
    if (extrasDrag?.id !== event.pointerId) return;
    const offset = event.clientX - extrasDrag.start;
    if (!extrasDrag.moving && Math.abs(offset) < 7) return;
    if (!extrasDrag.moving) {
      extrasDrag.moving = true;
      ignoreExtrasClick = true;
      extrasArtwork.setPointerCapture(event.pointerId);
      extrasArtwork.setAttribute('data-dragging', '');
    }
    event.preventDefault();
    extrasArtwork.scrollLeft = extrasDrag.left - offset;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
    extrasArtwork.addEventListener(type, event => {
      if (extrasDrag?.id !== event.pointerId || (type === 'pointerleave' && extrasDrag.moving)) return;
      extrasDrag = undefined;
      extrasArtwork.removeAttribute('data-dragging');
    });
  }
  extrasArtwork.addEventListener('click', event => {
    if (!ignoreExtrasClick || event.detail === 0) return;
    ignoreExtrasClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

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
    setExpanded(false, false);
    clearTimeout(session.timeout);
    session.player?.destroy();
    frameHost.replaceChildren();
    closeButton.hidden = true;
    expand.hidden = true;
    use.hidden = false;
    previewPlay.hidden = false;
    cover.hidden = false;
    setFeedback(message);
    endMovieAudio();
    if (restoreFocus)session.trigger.focus({preventScroll: true});
  }

  function setExpanded(open, restoreFocus = true) {
    if (open === preview.hasAttribute('data-expanded')) return;
    if (open) expandedPosition = {left: window.scrollX, top: window.scrollY};
    preview.toggleAttribute('data-expanded', open);
    expandedControls.hidden = !open;
    if (open) {
      if (typeof preview.showPopover === 'function') {
        preview.setAttribute('popover', 'manual');
        preview.showPopover();
      }
      preview.setAttribute('role', 'dialog');
      preview.setAttribute('aria-modal', 'true');
      preview.setAttribute('aria-label', '動画の拡大表示');
      for (let node = preview; node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling === node || !(sibling instanceof HTMLElement) || sibling.inert) continue;
          sibling.inert = true;
          backgroundElements.push(sibling);
        }
      }
    } else {
      if (preview.hasAttribute('popover')) {
        preview.hidePopover();
        preview.removeAttribute('popover');
      }
      preview.removeAttribute('role');
      preview.removeAttribute('aria-modal');
      preview.removeAttribute('aria-label');
      for (const sibling of backgroundElements.splice(0)) sibling.inert = false;
    }
    document.documentElement.classList.toggle('movie-expanded', open);
    if (!open) {
      window.scrollTo({...expandedPosition, behavior: 'instant'});
      expandedPosition = undefined;
    }
    if (restoreFocus) (open ? collapse : expand).focus({preventScroll: true});
  }

  function beginMovie(trigger) {
    const item = items[selectedIndex];
    if (!item || isLocked(item) || item.comingSoon || playback) return;
    if (takeover) {
      takeover.onPlay();
      return;
    }
    const frame = document.createElement(item.videoParts ? 'video' : 'iframe');
    if (item.videoParts) {
      frame.controls = true;
      frame.playsInline = true;
      frame.poster = item.thumbnail;
      frame.setAttribute('aria-label', item.title);
    } else {
    const params = new URLSearchParams({
      autoplay: '1',
      playsinline: '1',
      fs: '0',
      enablejsapi: '1',
      origin: location.origin
    });
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(item.youtubeId) + '?' + params;
    frame.title = item.title + '（YouTube）';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    }
    const fail = () => {
      if (playback === session)stopMovie({message: item.videoParts ? '動画を読み込めませんでした。もう一度再生してください。' : '埋め込みで再生できませんでした。「YouTubeで見る」から視聴できます。', restoreFocus: true});
    };
    const session = {trigger, timeout: setTimeout(fail, 12000)};
    playback = session;
    playEffect('confirm');
    startMovieAudio();
    setFeedback('動画を読み込み中…');
    previewPlay.hidden = true;
    cover.hidden = true;
    use.hidden = true;
    closeButton.hidden = false;
    expand.hidden = false;
    frameHost.replaceChildren(frame);
    closeButton.focus({preventScroll: true});
    if (item.videoParts) {
      clearTimeout(session.timeout);
      const controller = new AbortController();
      let url;
      session.player = {destroy() {
        controller.abort();
        frame.onerror = null;
        if (url) URL.revokeObjectURL(url);
        frame.pause();
        frame.removeAttribute('src');
        frame.load();
      }};
      frame.onloadedmetadata = () => { if (playback === session) setFeedback(); };
      frame.onended = () => { if (playback === session) stopMovie({restoreFocus:true}); };
      frame.onerror = fail;
      const parts = new Array(item.videoParts.length);
      let next = 0, received = 0;
      async function download() {
        while (next < parts.length && playback === session) {
          const i = next++;
          const response = await fetch(item.videoParts[i], {signal: controller.signal});
          if (!response.ok) throw new Error('Video unavailable');
          parts[i] = await response.blob();
          if (playback !== session) return;
          received += parts[i].size;
          setFeedback('動画を読み込み中… ' + Math.floor(received * 100 / item.videoBytes) + '%');
        }
      }
      Promise.all([download(), download(), download()]).then(() => {
        if (playback !== session) return;
        if (received !== item.videoBytes) return fail();
        url = URL.createObjectURL(new Blob(parts, {type: 'video/mp4'}));
        frame.src = url;
        frame.play().catch(() => {
          if (playback === session) setFeedback('動画内の再生ボタンを押してください。');
        });
      }).catch(fail);
      return;
    }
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
  const closeExpandedMovie = () => {
    if (!preview.hasAttribute('data-expanded')) return;
    playEffect('close');
    setExpanded(false);
  };
  const closeMovieManually = () => {
    if (!playback) return;
    playEffect('close');
    stopMovie({restoreFocus: true});
  };
  closeButton.addEventListener('click', closeMovieManually);
  expand.addEventListener('click', () => {
    if (!playback || preview.hasAttribute('data-expanded')) return;
    playEffect('open');
    setExpanded(true);
  });
  collapse.addEventListener('click', closeExpandedMovie);
  frameHost.addEventListener('click', event => {
    if (event.target === frameHost) closeExpandedMovie();
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && playback) {
      event.preventDefault();
      if (preview.hasAttribute('data-expanded')) closeExpandedMovie();
      else closeMovieManually();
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
    const direction = index < selectedIndex ? 'previous' : 'next';
    select(index, true);
    buttons[index].focus({preventScroll: true});
    playEffect(isLocked(items[index]) ? 'locked' : direction);
  });

  const inventoryStatus = field('movieInventoryStatus');
  fetch('data/movie-inventory.json', {cache: 'no-cache'}).then(response => {
    if (!response.ok) throw new Error('Movie Inventory unavailable');
    return response.json();
  }).then(data => {
    items = data.sort((a, b) => a.sortOrder - b.sortOrder);
    renderSlots();
    if (!items.length) {
      inventoryStatus.textContent = '登録された動画はありません。';
      return;
    }
    select(0);
    detail.hidden = false;
    inventoryStatus.hidden = true;
  }).catch(() => {
    inventoryStatus.textContent = '動画一覧を読み込めませんでした。ページを再読み込みしてください。';
  });

  return {
    close: stopMovie,
    setTakeover(next) {
      if (next) stopMovie();
      takeover = next;
      updateCreatorNote(items[selectedIndex]);
    },
    isExpanded: () => preview.hasAttribute('data-expanded'),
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
