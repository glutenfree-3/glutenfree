(() => {
  const $=id=>document.getElementById(id);
  const logo=document.querySelector('.logo');
  const gate=$('extraGate'), ocean=$('extraWorld'), boot=$('extraBoot'), fx=$('diveFX');
  const play=$('seaPlay'), stop=$('seaStop'), volume=$('seaVolume'), readout=$('seaVolumeReadout');
  const secondary=new Audio();
  secondary.preload='none';
  secondary.playsInline=true;
  const decks=[{media:$('seaAudio')},{media:secondary}];
  let active=decks[0], audio=active.media, overlap, triedOverlap=false;
  const fadeSeconds=3;
  const rise=Array.from({length:9},(_,step)=>{
    const x=step/8;
    return x*x*(3-2*x);
  });
  const fall=rise.map(value=>1-value);
  const status=$('seaPlayerStatus');
  const tracklist=$('seaTrackList'), lyrics=$('seaLyrics'), lyricsCopy=$('seaLyricsCopy');
  const tracks=[
    {title:'くらげの灯', src:'music/track-06.mp3', lyrics:`水面を叩いた　雨の音
遠い季節を　連れてくる

胸に咲くのは　くらげの灯
骨の隙間を　泳ぐ夢

ああ　幾千の夜を越え
なお消えぬ　声がある

眠れ　眠れ　月を　胸に抱き
我は唄わん　果てなき海を

燃える緋色の　髪を解き
冷たい潮に　身を委ね

もう一度だけ　空を見たい
もう一度だけ　声を聞きたい

眠れ　眠れ　蒼き淵よ
還れ　還れ　うたかたの子よ

千の悲しみ　胸に宿し
我は唄わん　終わらぬ海を

光は　ここにある`},
    {title:'月のかけら', src:'music/ocean-archive/tsuki-no-kakera.m4a', lyrics:`空の果てから　ひとひら
月のかけらが　降りました
誰も知らない　海の底
小さな灯が　ともりました

ゆらり　ゆらり
くらげのひ
深い海の　夢のなか

ひらり　ひらり
月のかけら
名前も知らぬ　光の子

夜のしじまに`},
    {title:'青のまどろみ', src:'music/ocean-archive/ao-no-madoromi.m4a'}
  ];
  const buttons=tracks.map(({title},index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=title;
    button.setAttribute('aria-pressed','false');
    button.addEventListener('click',()=>selectTrack(index));
    tracklist.append(button);
    return button;
  });
  let trackIndex=-1;
  const story=$('seaStory'), openStory=$('seaStoryOpen');
  const visualizer=ocean.querySelector('.sea-visualizer');
  const wavePaths=[...visualizer.querySelectorAll('.sea-wave')];
  const restPaths=wavePaths.map(path=>path.getAttribute('d'));
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let taps=0, last=0, busy=false, diving=false, saved=null;
  let seaLevel, seaGain, seaAnalyser, graphInitialized=false, bands, waveFrame=0, lastWaveAt=0, waveEnergy=0, audible=false;

  function setStatus(text='') {
    status.textContent=text;
    status.hidden=!text;
  }

  function nextTrackIndex() {
    return (trackIndex+1)%tracks.length;
  }

  function loadDeck(deck,index,preload) {
    if(deck.index===index && !deck.media.error)return;
    deck.index=index;
    deck.media.preload=preload;
    deck.media.src=tracks[index].src;
    if(preload==='auto')deck.media.load();
  }

  function setDeckGain(deck,value) {
    if(!deck.gain)return;
    const now=deck.gain.context.currentTime;
    deck.gain.gain.cancelScheduledValues(now);
    deck.gain.gain.setValueAtTime(value,now);
  }

  function prepareNext() {
    if(!decks.every(deck=>deck.gain))return;
    const standby=decks.find(deck=>deck!==active);
    setDeckGain(standby,0);
    loadDeck(standby,nextTrackIndex(),'auto');
  }

  function cancelOverlap() {
    if(overlap) {
      const {incoming}=overlap;
      overlap=null;
      incoming.media.pause();
      incoming.media.currentTime=0;
      setDeckGain(incoming,0);
    }
    setDeckGain(active,1);
    triedOverlap=false;
  }

  function selectTrack(index,resume=!audio.paused && !ocean.hidden) {
    if(index===trackIndex)return;
    cancelOverlap();
    audio.pause();
    loadDeck(active,index,'none');
    audio.currentTime=0;
    showTrack(index);
    setStatus();
    syncPlayer();
    stopVisuals();
    if(resume)startSea();
  }

  function showTrack(index) {
    const {title,lyrics:words}=tracks[index];
    if(trackIndex>=0)buttons[trackIndex].setAttribute('aria-pressed','false');
    trackIndex=index;
    buttons[index].setAttribute('aria-pressed','true');
    $('seaTrackNumber').textContent='OCEAN AUDIO · '+String(index+1).padStart(2,'0');
    $('seaTrackTitle').textContent=title;
    lyrics.hidden=!words;
    if(!words)lyrics.open=false;
    lyricsCopy.replaceChildren(...(words?.split('\n\n') ?? []).map(stanza=>{
      const paragraph=document.createElement('p');
      paragraph.textContent=stanza;
      return paragraph;
    }));
  }

  function setLevel(level) {
    const value=Math.round(level*100);
    volume.value=value;
    readout.value=value+'%';
    volume.setAttribute('aria-valuetext',value+'パーセント');
    const gain=audible?level:0;
    if(seaGain)seaGain.gain.value=gain;
    else audio.volume=gain;
  }

  function syncPlayer() {
    const playing=!audio.paused && !audio.ended;
    play.setAttribute('aria-label',playing?'一時停止':'再生');
    play.innerHTML=playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3v14H7zm7 0h3v14h-3z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
    stop.disabled=!playing && audio.currentTime===0;
  }

  function startSea(quiet=false) {
    audible=!quiet;
    // A GainNode also makes the slider work on devices that ignore media.volume.
    try {
      const context=AC();
      if(!graphInitialized) {
        graphInitialized=true;
        const gain=context.createGain();
        const analyser=context.createAnalyser();
        analyser.fftSize=512;
        analyser.smoothingTimeConstant=.9;
        gain.connect(analyser).connect(context.destination);
        for(const deck of decks) {
          try {
            const fader=context.createGain();
            fader.gain.value=deck===active?1:0;
            context.createMediaElementSource(deck.media).connect(fader).connect(gain);
            deck.gain=fader;
            deck.media.volume=1;
          } catch {
            // The active element can still carry the playlist on its own.
          }
        }
        if(active.gain) {
          seaAnalyser=analyser;
          bands=new Uint8Array(analyser.frequencyBinCount);
          seaGain=gain;
        }
      }
      if(context.state==='suspended' || context.state==='interrupted')context.resume().catch(()=>{});
    } catch {}
    setLevel(seaLevel ?? bgm.volume);
    for(const deck of decks)deck.media.muted=bgm.muted;
    if(!quiet)prepareNext();
    const playingDeck=active;
    return audio.play().catch(error=>{
      if(playingDeck===active && !quiet && !ocean.hidden && error.name!=='AbortError')setStatus('再生ボタンを押して音楽を聴く');
    });
  }

  function tryOverlap() {
    if(triedOverlap||!decks.every(deck=>deck.gain)||audio.paused||audio.seeking||ocean.hidden)return;
    const remaining=audio.duration-audio.currentTime;
    if(!(remaining>0 && remaining<=fadeSeconds))return;
    triedOverlap=true;
    const outgoing=active;
    const incoming=decks.find(deck=>deck!==outgoing);
    const index=nextTrackIndex();
    loadDeck(incoming,index,'auto');
    const blend=overlap={outgoing,incoming,index,started:false};
    incoming.media.currentTime=0;
    setDeckGain(incoming,0);
    incoming.media.play().then(()=>{
      if(overlap!==blend)return;
      if(audio.paused||audio.ended||ocean.hidden){cancelOverlap();return;}
      const now=seaGain.context.currentTime;
      const duration=Math.max(.02,audio.duration-audio.currentTime);
      for(const [deck,curve] of [[outgoing,fall],[incoming,rise]]) {
        // Reset just before scheduling the pair of complementary curves.
        deck.gain.gain.cancelScheduledValues(now);
        deck.gain.gain.setValueAtTime(curve[0],now);
        for(let step=1;step<curve.length;step++) {
          deck.gain.gain.linearRampToValueAtTime(curve[step],now+duration*step/(curve.length-1));
        }
      }
      blend.started=true;
    }).catch(()=>{
      if(overlap===blend) {
        cancelOverlap();
        triedOverlap=true;
      }
    });
  }

  function advanceTrack() {
    if(ocean.hidden)return;
    if(overlap?.started && !overlap.incoming.media.paused && !overlap.incoming.media.error) {
      const {outgoing,incoming,index}=overlap;
      overlap=null;
      active=incoming;
      audio=active.media;
      setDeckGain(outgoing,0);
      setDeckGain(incoming,1);
      triedOverlap=false;
      showTrack(index);
      syncPlayer();
      syncVisuals();
      prepareNext();
    }else selectTrack(nextTrackIndex(),true);
  }

  function stopVisuals() {
    cancelAnimationFrame(waveFrame);
    waveFrame=0;
    waveEnergy=0;
    visualizer.removeAttribute('data-playing');
    visualizer.style.removeProperty('--sea-energy');
    wavePaths.forEach((path,index)=>path.setAttribute('d',restPaths[index]));
  }

  function canAnimate() {
    return seaAnalyser && !audio.paused && !audio.muted && !ocean.hidden && !document.hidden && !reducedMotion.matches;
  }

  function animateWaves(now) {
    waveFrame=0;
    if(!canAnimate()){stopVisuals();return;}
    waveFrame=requestAnimationFrame(animateWaves);
    if(now-lastWaveAt<33)return;
    lastWaveAt=now;
    seaAnalyser.getByteFrequencyData(bands);
    const energy=bands.subarray(1,18).reduce((sum,band)=>sum+band,0)/(17*255);
    waveEnergy+=(energy-waveEnergy)*.12;
    visualizer.style.setProperty('--sea-energy',waveEnergy.toFixed(3));
    const time=audio.currentTime;
    wavePaths.forEach((path,row)=>{
      const points=[];
      for(let step=0;step<=16;step++){
        const u=step/16;
        const bell=Math.sin(Math.PI*u);
        const sway=Math.sin(u*7-time*(.7+row*.15)+row*1.1)
          +.28*Math.sin(u*13+time*.44-row*1.8);
        const y=27+(row-1)*3+sway*bell*(3+waveEnergy*(24-row*4));
        points.push([step===16?320:step*20,y]);
      }
      const last=points.length-1;
      let curve='M'+points[0].join(' ');
      for(let index=1;index<last;index++){
        const [x,y]=points[index], [nextX,nextY]=points[index+1];
        curve+='Q'+x+' '+y.toFixed(2)+' '+((x+nextX)/2)+' '+((y+nextY)/2).toFixed(2)+' ';
      }
      curve+='T'+points[last].join(' ');
      path.setAttribute('d',curve);
    });
  }

  function syncVisuals() {
    if(!canAnimate()){stopVisuals();return;}
    if(!waveFrame){
      visualizer.setAttribute('data-playing','');
      waveFrame=requestAnimationFrame(animateWaves);
    }
  }

  function stopSea() {
    cancelOverlap();
    audio.pause();
    audio.currentTime=0;
    setStatus();
    syncPlayer();
    stopVisuals();
  }

  play.addEventListener('click',()=>{
    if(ocean.hidden)return;
    if(audio.paused)startSea();
    else {
      audio.pause();
      cancelOverlap();
    }
  });
  stop.addEventListener('click',()=>{
    stopSea();
    play.focus({preventScroll:true});
  });
  volume.addEventListener('input',()=>{
    seaLevel=Number(volume.value)/100;
    setLevel(seaLevel);
  });
  for(const deck of decks) {
    const {media}=deck;
    for(const event of ['play','pause','seeked','emptied','error'])media.addEventListener(event,()=>{
      if(deck===active)syncPlayer();
    });
    for(const event of ['playing','pause','volumechange'])media.addEventListener(event,()=>{
      if(deck===active)syncVisuals();
    });
    media.addEventListener('timeupdate',()=>{if(deck===active)tryOverlap();});
    media.addEventListener('ended',()=>{if(deck===active)advanceTrack();});
    media.addEventListener('playing',()=>{if(deck===active)setStatus();});
    media.addEventListener('error',()=>{
      if(deck===active && !ocean.hidden)setStatus('音源を読み込めませんでした。');
    });
  }
  reducedMotion.addEventListener('change',syncVisuals);
  document.addEventListener('visibilitychange',syncVisuals);
  bgm.addEventListener('volumechange',()=>{
    for(const deck of decks)deck.media.muted=bgm.muted;
  });

  function openGate() {
    if(movieAudioState)movieInventory.close();
    if(!saved){saved={playing:!bgm.paused};bgm.pause();}
    boot.hidden=ocean.hidden=true;
    gate.hidden=false;
    stopSea();
    $('enterSea').focus({preventScroll:true});
  }

  function closeExtra() {
    gate.hidden=ocean.hidden=boot.hidden=true;
    stopSea();
    if(saved?.playing)playTrack();
    saved=null;
    logo.focus({preventScroll:true});
  }

  async function unlock() {
    if(busy)return;
    busy=true;
    boot.hidden=false;
    $('bootText').textContent='';
    for(const line of ['> SYSTEM SCANNING...','> UNKNOWN DATA FOUND.','> MOUNTING SECRET WORLD...','> ACCESS GRANTED.']){
      const row=document.createElement('div');
      row.textContent=line;
      $('bootText').append(row);
      try{retroClick();}catch{}
      await new Promise(resolve=>setTimeout(resolve,350));
    }
    openGate();
    busy=false;
  }

  logo.tabIndex=0;
  logo.setAttribute('role','button');
  function tap() {
    if(extraWorldOverlays.some(overlay=>!overlay.hidden))return;
    if(Date.now()-last>1600)taps=0;
    last=Date.now();
    if(++taps===5){taps=0;unlock();}
  }
  logo.addEventListener('click',tap);
  logo.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();tap();}
  });
  $('extraReturn').addEventListener('click',closeExtra);
  selectTrack(0);

  function diveSound(){if(!sfxEnabled || bgm.muted)return;try{const c=new (window.AudioContext||window.webkitAudioContext)();c.resume().catch(()=>{});const t=c.currentTime;const master=c.createGain();master.gain.value=.55;master.connect(c.destination);const len=Math.floor(c.sampleRate*2.5),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let z=0;for(let i=0;i<len;i++){z=.96*z+.04*(Math.random()*2-1);d[i]=z*3}const n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();n.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(1300,t);f.frequency.exponentialRampToValueAtTime(180,t+2.3);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.33,t+.22);g.gain.exponentialRampToValueAtTime(.001,t+2.45);n.connect(f).connect(g).connect(master);n.start(t);for(let i=0;i<24;i++){const a=t+.06+i*.087+Math.random()*.045,o=c.createOscillator(),v=c.createGain(),freq=140+Math.random()*490;o.type='sine';o.frequency.setValueAtTime(freq,a);o.frequency.exponentialRampToValueAtTime(freq*(1.5+Math.random()),a+.14);v.gain.setValueAtTime(.001,a);v.gain.exponentialRampToValueAtTime(.10+Math.random()*.10,a+.026);v.gain.exponentialRampToValueAtTime(.001,a+.19);o.connect(v).connect(master);o.start(a);o.stop(a+.20)}setTimeout(()=>c.close().catch(()=>{}),2800)}catch(e){}}

  $('enterSea').addEventListener('click',async ()=>{
    if(diving)return;
    diving=true;
    $('enterSea').disabled=true;
    startSea(true);
    diveSound();
    try {
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        fx.querySelectorAll('i').forEach(bubble=>bubble.remove());
        for(let index=0;index<42;index++) {
          const bubble=document.createElement('i'), size=7+Math.random()*38;
          bubble.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;--life:${1.2+Math.random()*1.4}s;--delay:${Math.random()*.85}s;--drift:${(Math.random()-.5)*150}px`;
          fx.append(bubble);
        }
        fx.hidden=false;
        await fx.animate([{opacity:0},{opacity:1}],{duration:420,fill:'forwards'}).finished;
        await new Promise(resolve=>setTimeout(resolve,1500));
      }
      gate.hidden=true;
      ocean.hidden=false;
      ocean.scrollTop=0;
      audio.currentTime=0;
      startSea();
      syncVisuals();
      $('seaBack').focus({preventScroll:true});
      if(!fx.hidden)await fx.animate([{opacity:1},{opacity:0}],{duration:650,fill:'forwards'}).finished;
    } finally {
      fx.hidden=true;
      fx.getAnimations().forEach(animation=>animation.cancel());
      $('enterSea').disabled=false;
      diving=false;
    }
  });

  $('seaBack').addEventListener('click',openGate);
  openStory.addEventListener('click',()=>{
    if(story.open)return;
    story.showModal();
  });
  $('seaStoryClose').addEventListener('click',()=>story.close());
  story.addEventListener('click',event=>{
    if(event.target!==story)return;
    const {left,right,top,bottom}=story.getBoundingClientRect();
    if(event.clientX<left || event.clientX>right || event.clientY<top || event.clientY>bottom)story.close();
  });
  story.addEventListener('close',()=>{
    if(ocean.hidden)return;
    openStory.focus({preventScroll:true});
  });
  $('seaTalk').addEventListener('click',()=>{
    const lines=['遠くから、微かな旋律が聞こえる。','光の粒が、静かに漂っている。','ここにはまだ、知らない物語がある。'];
    $('seaLine').textContent=lines[Math.floor(Math.random()*lines.length)];
  });

  window.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&saved&&!diving&&!story.open)closeExtra();
  });
  window.addEventListener('keydown',event=>{
    if((saved||busy) && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(event.key) && event.target===document.body) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  },true);
})();
