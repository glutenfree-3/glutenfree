function createAudioArchive({ root, audio, tracks, openTrack, getAudioContext, initialVolume = audio.volume, playEffect = () => {} }) {
  const element = id => document.getElementById(id);
  const title = element('soundTestTitle');
  const play = element('soundTestPlay');
  const time = element('soundTestProgress');
  const elapsed = element('soundTestElapsed');
  const duration = element('soundTestDuration');
  const volume = element('archiveVolume');
  const miniVolume = element('miniVolume');
  const miniVolumeReadout = element('miniVolumeReadout');
  const mute = element('archiveMute');
  const shuffle = element('archiveShuffle');
  const repeat = element('archiveRepeat');
  const playback = element('archivePlayback');
  const signal = element('archiveSignal');
  const wave = element('archiveWave');
  const waveModes = element('archiveWaveModes');
  const spectrum = element('archiveSpectrum');
  const views = element('archiveViews');
  const signalTab = element('archiveSignalTab');
  const lyricsTab = element('archiveLyricsTab');
  const signalPanel = element('archiveSignalPanel');
  const lyricsPanel = element('archiveLyricsPanel');
  const lyricsText = element('archiveLyricsText');
  const lyricsScroll = element('archiveLyricsScroll');
  const lyricsTools = element('archiveLyricsTools');
  const lyricsFollow = element('archiveLyricsFollow');
  const fileSpectrum = document.createElement('canvas');
  fileSpectrum.id = 'archiveFileSpectrum';
  fileSpectrum.setAttribute('aria-hidden', 'true');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let analyser;
  let output, voiceGain;
  let voiceLevel=1;
  let samples;
  let frequencies;
  // Offline signal frames are only used while the browser has no live input.
  const signalAssets = new Map();
  const signalFrameRate = 25;
  const signalWavePoints = 96;
  const signalBandCount = 24;
  const signalFrameSize = signalWavePoints + signalBandCount;
  let recordedFrame;
  let frame = 0;
  let lastDraw = 0;
  let nearArchive = true;
  let activeIndex = -1;
  let trackAccent;
  let themedAccent;
  let temporaryTrack;
  let active = false;
  audio.volume = initialVolume;
  let softwareVolume = Math.abs(audio.volume - initialVolume) > .005 ? initialVolume : undefined;
  const voiceDucks = new Map();
  let live = false;
  const waveModeKey = 'glutenfree:archive-wave-mode';
  const waveInputs = [...waveModes.querySelectorAll('input')];
  let waveMode = 'line';
  try {
    const savedMode = localStorage.getItem(waveModeKey);
    const savedInput = waveInputs.find(input => input.value === savedMode);
    if (savedInput) {
      savedInput.checked = true;
      waveMode = savedInput.value;
    }
  } catch {
    // The controls still work with storage disabled.
  }
  waveModes.addEventListener('change', event => {
    if (!waveInputs.includes(event.target)) return;
    waveMode = event.target.value;
    playEffect('click');
    drawWave(live);
    try { localStorage.setItem(waveModeKey, waveMode); } catch {}
  });
  let lyricCues = [];
  let currentLyric = null;
  let followLyrics = true;

  const rows = tracks.map((track, index) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    if (track.accent) {
      button.classList.add('archive-themed-file');
      button.style.setProperty('--archive-file-accent', track.accent);
    }
    const fileIcon = document.createElement('span');
    fileIcon.className = 'archive-file-icon';
    fileIcon.setAttribute('aria-hidden', 'true');
    const number = document.createElement('span');
    number.className = 'archive-file-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const name = document.createElement('span');
    name.className = 'archive-file-name';
    const label = document.createElement('span');
    label.textContent = track.title;
    const access = document.createElement('span');
    access.className = 'archive-file-access';
    access.textContent = 'ACCESS GRANTED';
    name.append(label);
    if (track.artist) {
      const artist = document.createElement('span');
      artist.className = 'archive-file-artist';
      artist.lang = 'ja';
      artist.textContent = track.artist;
      name.append(artist);
    }
    name.append(access);
    const open = document.createElement('span');
    open.className = 'archive-file-open';
    open.textContent = '// OPEN';
    button.append(fileIcon, number, name, open);
    button.addEventListener('click', () => openTrack(index));
    li.append(button);
    element('soundTestTracks').append(li);
    return button;
  });

  function formatTime(seconds) {
    const whole = Math.floor(seconds);
    return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
  }

  function updateTime() {
    const ready = Number.isFinite(audio.duration) && audio.duration > 0;
    time.disabled = !ready;
    time.max = ready ? Math.max(0, Math.ceil(audio.duration) - 1) : 0;
    time.value = ready ? Math.floor(audio.currentTime) : 0;
    time.style.setProperty('--archive-value', (ready ? audio.currentTime / audio.duration * 100 : 0) + '%');
    elapsed.textContent = formatTime(audio.currentTime);
    duration.textContent = ready ? formatTime(audio.duration) : '–:––';
    time.setAttribute('aria-valuetext', elapsed.textContent + ' / ' + duration.textContent);
    updateLyrics();
  }

  function updateLyrics(recenter = false) {
    if (!lyricCues.length || lyricsPanel.hidden) return;
    const seconds = audio.currentTime;
    const latest = lyricCues.findLast(({start}) => start <= seconds);
    const cue = !audio.ended && latest && seconds < latest.end ? latest.line : null;
    if (cue === currentLyric && !recenter) return;
    currentLyric?.removeAttribute('aria-current');
    currentLyric = cue;
    cue?.setAttribute('aria-current', 'true');
    if (!followLyrics) return;
    const bounds = lyricsScroll.getBoundingClientRect();
    const line = (cue || latest?.line)?.getBoundingClientRect();
    const top = line ? lyricsScroll.scrollTop + line.top - bounds.top - (bounds.height - line.height) / 2 : 0;
    lyricsScroll.scrollTo({top, behavior: recenter || audio.seeking || reducedMotion.matches ? 'instant' : 'smooth'});
  }

  function browseLyrics() {
    followLyrics = false;
  }

  lyricsScroll.addEventListener('wheel', browseLyrics, {passive: true});
  lyricsScroll.addEventListener('touchmove', browseLyrics, {passive: true});
  lyricsScroll.addEventListener('pointerdown', event => {
    const scrollbarEdge = lyricsScroll.getBoundingClientRect().left + lyricsScroll.clientWidth;
    if (event.clientX >= scrollbarEdge) browseLyrics();
  });
  lyricsScroll.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) browseLyrics();
  });
  lyricsFollow.addEventListener('click', () => {
    followLyrics = true;
    playEffect('confirm');
    updateLyrics(true);
  });

  time.addEventListener('input', () => {
    if (time.disabled) return;
    audio.currentTime = Number(time.value);
    updateTime();
  });

  time.addEventListener('change', () => {
    if (!time.disabled) playEffect('seek');
  });

  function updateVolume() {
    const value = softwareVolume ?? audio.volume;
    volume.value = Math.round(value * 100);
    volume.style.setProperty('--archive-value', volume.value + '%');
    miniVolume.value = volume.value;
    miniVolumeReadout.value = volume.value + '%';
    mute.setAttribute('aria-pressed', String(audio.muted));
    if (output) output.gain.value = softwareVolume ?? 1;
  }

  function setVolumeFromControl(event) {
    const value = Number(event.currentTarget.value) / 100;
    audio.volume = value;
    softwareVolume = Math.abs(audio.volume - value) > .005 ? value : undefined;
    if (value > 0 && audio.muted) audio.muted = false;
    if (softwareVolume !== undefined) enableAnalysis();
    updateVolume();
  }

  for (const slider of [volume, miniVolume]) {
    slider.addEventListener('input', setVolumeFromControl);
    slider.addEventListener('change', () => playEffect('seek'));
  }
  mute.addEventListener('click', () => {
    audio.muted = !audio.muted;
    playEffect(audio.muted ? 'off' : 'on');
  });
  repeat.addEventListener('click', () => {
    audio.loop = !audio.loop;
    repeat.setAttribute('aria-pressed', String(audio.loop));
    playEffect(audio.loop ? 'on' : 'off');
  });
  shuffle.addEventListener('click', () => {
    const enabled = shuffle.getAttribute('aria-pressed') !== 'true';
    shuffle.setAttribute('aria-pressed', String(enabled));
    playEffect(enabled ? 'on' : 'off');
  });

  // Connect the shared media element once, after audio can run in this browser.
  async function enableAnalysis() {
    if (!(window.AudioContext || window.webkitAudioContext)) return;
    try {
      const context = getAudioContext();
      if (context.state !== 'running') await context.resume();
      if (context.state !== 'running') return;
      if (analyser) {
        setPlaying(!audio.paused && !audio.ended && !audio.error);
        return;
      }
      const node = context.createAnalyser();
      node.fftSize = 2048;
      node.smoothingTimeConstant = .55;
      const gain = context.createGain();
      const duck = context.createGain();
      duck.gain.value = voiceLevel;
      context.createMediaElementSource(audio).connect(node).connect(gain).connect(duck).connect(context.destination);
      voiceGain = duck;
      analyser = node;
      output = gain;
      updateVolume();
      samples = new Float32Array(node.fftSize);
      frequencies = new Uint8Array(node.frequencyBinCount);
      context.addEventListener('statechange', () => setPlaying(root.dataset.playing === 'true'));
      setPlaying(root.dataset.playing === 'true');
    } catch {
      // Playback and the idle display still work without an analyser.
    }
  }

  // Keep temporary voice ducking separate from user volume and mute.
  function setVoiceDucking(level, duration = 0) {
    const previous = voiceLevel;
    if (previous === level) return;
    voiceLevel = level;
    if (!voiceGain) {
      if (level < 1) enableAnalysis();
      return;
    }
    const parameter = voiceGain.gain;
    const now = voiceGain.context.currentTime;
    if (duration > 0) {
      if (parameter.cancelAndHoldAtTime) parameter.cancelAndHoldAtTime(now);
      else {
        parameter.cancelScheduledValues(now);
        parameter.setValueAtTime(previous, now);
      }
      parameter.linearRampToValueAtTime(level, now + duration);
    } else {
      parameter.cancelScheduledValues(now);
      parameter.setValueAtTime(level, now);
    }
  }

  // Every audible clip owns its duck until it stops, even if it is interrupted.
  function watchVoiceDucking(clip, {level = .4, release = .5} = {}) {
    const quietEvents = ['pause', 'ended', 'error', 'emptied', 'waiting', 'abort'];
    const clear = () => {
      if (!voiceDucks.delete(clip)) return;
      setVoiceDucking(Math.min(1, ...voiceDucks.values()), release);
    };
    const begin = () => {
      if (clip.paused || clip.ended || clip.muted || !clip.volume || clip.readyState < 2) return;
      voiceDucks.set(clip, level);
      setVoiceDucking(Math.min(...voiceDucks.values()), .12);
    };
    const checkVolume = () => {
      if (clip.muted || !clip.volume) clear();
      else if (!clip.paused && !clip.ended && clip.readyState >= 3) begin();
    };
    clip.addEventListener('playing', begin);
    clip.addEventListener('volumechange', checkVolume);
    for (const event of quietEvents) clip.addEventListener(event, clear);
    return () => {
      clear();
      clip.removeEventListener('playing', begin);
      clip.removeEventListener('volumechange', checkVolume);
      for (const event of quietEvents) clip.removeEventListener(event, clear);
    };
  }

  function surface(canvas) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return null;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const pixelsWide = Math.round(width * scale);
    const pixelsHigh = Math.round(height * scale);
    if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
    if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, width, height);
    return { context, width, height };
  }

  function drawWave(hasSignal = false) {
    const area = surface(wave);
    if (!area) return;
    const { context, width, height } = area;
    const middle = height / 2;
    context.fillStyle = trackAccent ? trackAccent + '55' : '#bede9c55';
    context.fillRect(0, middle, width, 1);
    if (!hasSignal) return;
    if (waveMode === 'mirror') {
      drawMirror(area);
    } else {
      drawLine(area);
    }
  }

  function drawLine({context, width, height}) {
    // Keep the oscilloscope legible across the player's volume range.
    let peak = .001;
    if (!recordedFrame) {
      for (const value of samples) peak = Math.max(peak, Math.abs(value));
    }
    const count = recordedFrame ? signalWavePoints : 384;
    const valueAt = index => recordedFrame ? (recordedFrame[index] - 128) / 128 : samples[index * 4];
    if (recordedFrame) {
      for (let index = 0; index < count; index++) peak = Math.max(peak, Math.abs(valueAt(index)));
      peak = Math.max(peak, .16);
    }
    const scale = height * .45 / peak;
    const middle = height / 2;
    context.beginPath();
    for (let index = 0; index < count; index++) {
      const x = index / (count - 1) * width;
      const y = middle - valueAt(index) * scale;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.strokeStyle = trackAccent || '#c4ff00';
    context.lineWidth = 2.5;
    context.shadowColor = trackAccent ? trackAccent + '7a' : '#b4ec347a';
    context.shadowBlur = 7;
    context.stroke();
    context.shadowBlur = 0;
    context.strokeStyle = trackAccent ? '#fff8e6' : '#f1ffd0';
    context.lineWidth = .85;
    context.stroke();
  }

  function frequencyPeak(index, count) {
    if (recordedFrame) {
      const position = index / Math.max(1, count - 1) * (signalBandCount - 1);
      const low = Math.floor(position);
      const high = Math.min(low + 1, signalBandCount - 1);
      const fraction = position - low;
      return (recordedFrame[signalWavePoints + low] * (1 - fraction)
        + recordedFrame[signalWavePoints + high] * fraction) / 255;
    }
    // Log-spaced bins retain detail in the audible bass and midrange.
    const start = Math.floor(Math.pow(450, index / count));
    const end = Math.max(start + 1, Math.floor(Math.pow(450, (index + 1) / count)));
    let peak = 0;
    for (let bin = start; bin < end; bin++) peak = Math.max(peak, frequencies[bin] || 0);
    return peak / 255;
  }

  function drawMirror({context, width, height}) {
    const count = Math.min(48, Math.max(18, Math.floor(width / 8)));
    const column = width / count;
    const middle = height / 2;
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, trackAccent || '#deff80');
    gradient.addColorStop(.5, trackAccent ? trackAccent + 'a0' : '#86c129a0');
    gradient.addColorStop(1, trackAccent || '#deff80');
    context.fillStyle = gradient;
    for (let index = 0; index < count; index++) {
      const half = Math.pow(frequencyPeak(index, count), 1.45) * middle * .92;
      if (half < 1) continue;
      context.fillRect(index * column + 1, middle - half, Math.max(1, column - 2), half * 2);
    }
  }

  function drawSpectrum(canvas, count, hasSignal = false) {
    const area = surface(canvas);
    if (!area) return;
    const { context, width, height } = area;
    const column = width / count;
    context.fillStyle = trackAccent ? trackAccent + '66' : '#779a2466';
    context.fillRect(0, height - 1, width, 1);
    if (!hasSignal) return;
    context.fillStyle = trackAccent || '#c4ff00';
    for (let index = 0; index < count; index++) {
      const bar = frequencyPeak(index, count) * height * .94;
      context.fillRect(index * column, height - bar, Math.max(1, column - 2), bar);
    }
  }

  function draw(now) {
    frame = 0;
    if (!live) return;
    frame = requestAnimationFrame(draw);
    if (!nearArchive || root.hidden) return;
    if (!lastDraw || now - lastDraw >= (reducedMotion.matches ? 480 : 30)) {
      lastDraw = now;
      let hasLiveInput = false;
      if (analyser?.context.state === 'running') {
        analyser.getFloatTimeDomainData(samples);
        analyser.getByteFrequencyData(frequencies);
        hasLiveInput = samples.some(sample => Math.abs(sample) > .0005) || frequencies.some(value => value > 2);
      }
      const recording = hasLiveInput ? undefined : currentSignal();
      if (!hasLiveInput && !recording) loadSignal();
      if (recording) {
        const offset = Math.min(Math.floor(audio.currentTime * signalFrameRate) * signalFrameSize,
          recording.length - signalFrameSize);
        recordedFrame = recording.subarray(offset, offset + signalFrameSize);
      } else {
        recordedFrame = undefined;
      }
      const hasSignal = hasLiveInput || Boolean(recordedFrame);
      showSignalStatus(hasLiveInput ? 'LIVE INPUT' : hasSignal ? 'TRACK SIGNAL' : 'NO INPUT');
      drawWave(hasSignal);
      drawSpectrum(spectrum, 32, hasSignal);
      drawSpectrum(fileSpectrum, 11, hasSignal);
    }
  }

  function drawIdleSignal() {
    if (root.hidden || (activeIndex < 0 && !temporaryTrack)) return;
    drawWave();
    drawSpectrum(spectrum, 32);
    drawSpectrum(fileSpectrum, 11);
  }

  function signalSource() {
    const filename = tracks[activeIndex]?.src.match(/^music\/([\w-]+)\.m4a(?:\?|$)/)?.[1];
    return filename ? 'data/' + filename + '-signal.bin?v=archive-waveforms' : undefined;
  }

  function currentSignal() {
    return signalAssets.get(signalSource())?.data;
  }

  function loadSignal() {
    const src = signalSource();
    if (!src || signalAssets.has(src)) return;
    const asset = {};
    signalAssets.set(src, asset);
    fetch(src).then(response => {
      if (!response.ok) throw new Error('Signal data unavailable');
      return response.arrayBuffer();
    }).then(buffer => {
      if (!buffer.byteLength || buffer.byteLength % signalFrameSize) return;
      asset.data = new Uint8Array(buffer);
      if (signalSource() === src) setPlaying(!audio.paused && !audio.ended && !audio.error);
    }).catch(() => {});
  }

  function showSignalStatus(value) {
    if (signal.textContent !== value) signal.textContent = value;
  }

  function showView(tab) {
    const showLyrics = tab === lyricsTab && !views.hidden;
    signalTab.setAttribute('aria-selected', String(!showLyrics));
    lyricsTab.setAttribute('aria-selected', String(showLyrics));
    signalTab.tabIndex = showLyrics ? -1 : 0;
    lyricsTab.tabIndex = showLyrics ? 0 : -1;
    signalPanel.hidden = showLyrics;
    lyricsPanel.hidden = !showLyrics;
    if (showLyrics) updateLyrics(true);
    if (!showLyrics && !live) drawIdleSignal();
  }

  for (const tab of [signalTab, lyricsTab]) {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') === 'true') return;
      showView(tab);
      playEffect('click');
    });
    tab.addEventListener('keydown', event => {
      const next = event.key === 'Home' ? signalTab : event.key === 'End' ? lyricsTab
        : event.key === 'ArrowLeft' || event.key === 'ArrowRight' ? (tab === signalTab ? lyricsTab : signalTab)
        : null;
      if (!next) return;
      event.preventDefault();
      if (next !== tab) {
        showView(next);
        playEffect(next === signalTab ? 'previous' : 'next');
      }
      next.focus();
    });
  }

  function setPlaying(playing) {
    root.dataset.playing = String(playing);
    play.setAttribute('aria-label', playing ? '一時停止' : '再生');
    playback.textContent = audio.error ? (themedAccent ? '知らんがな' : 'ERROR') : playing ? 'PLAYING' : audio.currentTime > 0 ? 'PAUSED' : 'STANDBY';
    const analyserReady = analyser?.context.state === 'running';
    if (playing && !analyserReady) loadSignal();
    const running = Boolean(playing && (analyserReady || currentSignal()));
    if (!running) showSignalStatus(audio.currentTime > 0 && !playing ? 'HOLD' : 'NO INPUT');
    if (running === live) return;
    live = running;
    if (live) {
      lastDraw = 0;
      frame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      drawIdleSignal();
    }
  }

  function refreshAccent() {
    trackAccent = themedAccent || tracks[activeIndex]?.accent;
    root.toggleAttribute('data-themed-track', Boolean(trackAccent));
    if (trackAccent) root.style.setProperty('--media-accent', trackAccent);
    else root.style.removeProperty('--media-accent');
  }
  function setAccentOverride(accent) {
    themedAccent = accent;
    refreshAccent();
    setPlaying(!audio.paused && !audio.ended && !audio.error);
    if (!live) drawIdleSignal();
  }
  function select(index, override) {
    activeIndex = index;
    const track = override || tracks[index];
    refreshAccent();
    const hasLyricsView = typeof track.lyrics === 'string';
    if (!hasLyricsView && (views.contains(document.activeElement) || lyricsPanel.contains(document.activeElement))) {
      play.focus({ preventScroll: true });
    }
    if (!track.lyricTiming && document.activeElement === lyricsFollow) lyricsTab.focus({preventScroll: true});
    views.hidden = !hasLyricsView;
    if (hasLyricsView) {
      signalPanel.setAttribute('role', 'tabpanel');
      signalPanel.setAttribute('aria-labelledby', signalTab.id);
      signalPanel.tabIndex = 0;
    } else {
      signalPanel.removeAttribute('role');
      signalPanel.removeAttribute('aria-labelledby');
      signalPanel.removeAttribute('tabindex');
    }
    setLyrics(track);
    const id = override ? 'JOKER TIME' : 'TRK_' + String(index + 1).padStart(3, '0');
    root.querySelectorAll('.archive-track-id').forEach(node => { node.textContent = id; });
    const parts = track.title.match(/^(\d{3})\s+(.+)$/);
    title.replaceChildren();
    if (parts) {
      const code = document.createElement('span');
      code.className = 'archive-status-code';
      code.textContent = parts[1];
      const name = document.createElement('span');
      name.textContent = parts[2];
      title.append(code, ' ', name);
    } else {
      title.textContent = track.title;
    }
    title.classList.remove('archive-changed');
    if (active && !reducedMotion.matches) {
      void title.offsetWidth;
      title.classList.add('archive-changed');
    }
    rows.forEach((row, rowIndex) => {
      if (index === rowIndex) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    });
    if (override) fileSpectrum.remove();
    else rows[index].append(fileSpectrum);
    showView(lyricsPanel.hidden ? signalTab : lyricsTab);
    updateTime();
  }

  function setTemporaryTrack(track) {
    temporaryTrack=track;
    const locked=Boolean(track);
    for(const control of [element('archivePrevious'),element('archiveNext'),repeat,shuffle,...rows])control.disabled=locked;
    repeat.setAttribute('aria-pressed',String(audio.loop));
    if(locked)select(-1,track);
  }

  function setLyrics(track) {
    lyricCues = [];
    currentLyric = null;
    followLyrics = true;
    lyricsText.classList.toggle('archive-lyrics-empty', !track.lyrics);
    lyricsText.textContent = track.lyrics || '歌詞は準備中です。';
    lyricsText.lang = track.lyricsLanguage || 'ja';
    if (track.lyricTiming) {
      const fragment = document.createDocumentFragment();
      let line;
      let stanza = false;
      for (const text of track.lyrics.split('\n')) {
        if (!text.trim()) {
          stanza = true;
          continue;
        }
        if (line && !stanza && track.lyricsLanguage === 'en' && /^(?:（.*）|\(.*\))$/.test(text)) {
          const translation = document.createElement('span');
          translation.className = 'archive-lyric-translation';
          translation.lang = 'ja';
          translation.textContent = text;
          line.append(translation);
          continue;
        }
        const [start, end] = track.lyricTiming[lyricCues.length] ?? [];
        line = document.createElement('span');
        line.className = 'archive-lyric-line';
        line.textContent = text;
        line.toggleAttribute('data-stanza', stanza);
        if (track.lyricClues?.has(text)) line.setAttribute('data-lyric-clue', '');
        stanza = false;
        lyricCues.push({start, end, line});
        fragment.append(line);
      }
      lyricsText.replaceChildren(fragment);
    } else if (track.lyricsLanguage === 'en') {
      const lines = track.lyrics.split('\n').flatMap((line, index) => {
        const prefix = index === 0 ? [] : ['\n'];
        if (!/^(?:（.*）|\(.*\))$/.test(line)) return [...prefix, line];
        const translation = document.createElement('span');
        translation.className = 'archive-lyric-translation';
        translation.lang = 'ja';
        translation.textContent = line;
        return [...prefix, translation];
      });
      lyricsText.replaceChildren(...lines);
    }
    lyricsTools.hidden = !lyricCues.length;
    lyricsScroll.scrollTop = 0;
  }

  function setActive(visible) {
    active = visible;
  }

  // The waveform follows playback, not the active navigation tab. Avoid raster
  // work far off-screen, but resume drawing before the archive enters view.
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      nearArchive = entry.isIntersecting;
      if (nearArchive) lastDraw = 0;
    }, {rootMargin: '160px 0px'}).observe(root);
  }

  // Size the canvases after the archive is revealed and after responsive reflow.
  if (window.ResizeObserver) {
    new ResizeObserver(() => { if (!live) drawIdleSignal(); }).observe(wave);
  } else {
    window.addEventListener('resize', () => { if (!live) drawIdleSignal(); });
  }

  for (const event of ['timeupdate', 'durationchange', 'emptied', 'seeking', 'seeked', 'ended']) audio.addEventListener(event, updateTime);
  audio.addEventListener('volumechange', updateVolume);
  audio.addEventListener('playing', () => { enableAnalysis(); });
  updateVolume();
  return { select, setPlaying, setActive, enableAnalysis, setAccentOverride, setTemporaryTrack, watchVoiceDucking, volumeLevel: () => softwareVolume ?? audio.volume, shuffled: () => shuffle.getAttribute('aria-pressed') === 'true' };
}
