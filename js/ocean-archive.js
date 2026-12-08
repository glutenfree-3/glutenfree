(() => {
  const $=id=>document.getElementById(id);
  const logo=document.querySelector('.logo');
  const gate=$('extraGate'), ocean=$('extraWorld'), boot=$('extraBoot'), fx=$('diveFX');
  const oceanPortal=$('extraOceanPortal'), oceanSummary=$('extraOceanSummary');
  const flowerPortal=$('extraFlowerPortal'), flowerSummary=$('extraFlowerSummary');
  const archiveOptions=[...gate.querySelectorAll('button[data-archive-option]')];
  const archiveAudio=new Audio();
  archiveAudio.loop=true;
  archiveAudio.preload='auto';
  const diveVideo=$('oceanDiveVideo');
  const diveFadeIn=420, diveHold=1500, diveFadeOut=650;
  const openingCueOffset=.14; // Skip only the near-silent lead-in on entry.
  const archiveBgmGain=.8;
  let archiveGain, archiveBgmQuiet=false;
  const audio=$('seaAudio'), play=$('seaPlay'), stop=$('seaStop'), volume=$('seaVolume'), readout=$('seaVolumeReadout');
  const status=$('seaPlayerStatus'), topBgm=$('seaTopBgm');
  const seek=$('seaSeek'), elapsed=$('seaElapsed'), duration=$('seaDuration');
  const tracklist=$('seaTrackList'), lyricsCopy=$('seaLyricsCopy');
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
くらげの灯
深い海の　夢のなか

ひらり　ひらり
月のかけら
名前も知らぬ　光の子

夜のしじまに`},
    {title:'青のまどろみ', src:'music/ocean-archive/ao-no-madoromi.m4a', emptyLyrics:'No lyric', opening:true},
    {title:'光の迷い子', src:'music/ocean-archive/hikari-no-mayoigo.m4a', lyrics:`ある夜　海に落ちてきた
名前も知らない　光の子
どこから来たのと　尋ねても
小さく揺れるばかりでした

ゆらゆら　ゆらめく
蒼の向こう
くらげがひとつ　灯をともす

きらきら　こぼれる
月の色
光の迷い子　どこへゆく`},
    {title:'お月さまには内緒', src:'music/ocean-archive/otsukisama-ni-wa-naisho.m4a', lyrics:`くらげがふわり　灯をともす
小さな泡が　鐘を鳴らす
今宵もひそかに　始まります
海の底の　音楽会

ゆらり　ゆらり　踊りましょう
ぽろん　ころろん　奏でましょう
お月さまには　内緒です

最後の音は　泡になり
深い海の　夢のなか`}
  ];
  const openingTrack=Math.max(0,tracks.findIndex(track=>track.opening));
  const archiveSources={ocean:tracks[openingTrack].src,flower:'music/flower-archive/fiorene.m4a'};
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
  const story=$('seaStory'), music=$('seaMusic'), character=$('seaCharacter'), gallery=$('seaGallery');
  const oceanPanelOpen=()=>[story,music,character,gallery].some(panel=>panel.open);
  const visualizer=ocean.querySelector('.sea-visualizer');
  const wavePaths=[...visualizer.querySelectorAll('.sea-wave')];
  const restPaths=wavePaths.map(path=>path.getAttribute('d'));
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let taps=0, last=0, busy=false, diving=false, saved=null;
  let seaLevel, seaGain, seaAnalyser, bands, waveFrame=0, lastWaveAt=0, waveEnergy=0, audible=false;

  function setStatus(text='') {
    status.textContent=text;
    status.hidden=!text;
  }

  function selectTrack(index, resume=!audio.paused && !ocean.hidden) {
    if(index===trackIndex)return;
    const {title,src,lyrics:words,emptyLyrics}=tracks[index];
    if(trackIndex>=0)buttons[trackIndex].setAttribute('aria-pressed','false');
    trackIndex=index;
    buttons[index].setAttribute('aria-pressed','true');
    audio.pause();
    audio.src=src;
    $('seaTrackNumber').textContent='OCEAN AUDIO · '+String(index+1).padStart(2,'0');
    $('seaTrackTitle').textContent=title;
    lyricsCopy.replaceChildren(...(words?.split('\n\n') ?? [emptyLyrics ?? '歌詞は未掲載です。']).map(stanza=>{
      const paragraph=document.createElement('p');
      paragraph.textContent=stanza;
      if(!words)paragraph.className='sea-lyrics-empty';
      if(emptyLyrics&&!words)paragraph.lang='en';
      return paragraph;
    }));
    lyricsCopy.scrollTop=0;
    setStatus();
    syncPlayer();
    stopVisuals();
    if(resume)startSea();
  }

  function setLevel(level) {
    const value=Math.round(level*100);
    volume.value=value;
    readout.value=value+'%';
    volume.setAttribute('aria-valuetext',value+'パーセント');
    const gain=audible?level:0;
    if(seaGain){
      const now=seaGain.context.currentTime;
      seaGain.gain.cancelScheduledValues(now);
      seaGain.gain.setValueAtTime(gain,now);
    }
    else audio.volume=gain;
  }

  function formatSeaTime(value) {
    const seconds=Math.max(0,Math.floor(value));
    return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  }

  function syncTimeline() {
    const length=audio.duration;
    const ready=audio.readyState>=1 && audio.currentSrc===audio.src && Number.isFinite(length) && length>0;
    const position=ready?Math.min(audio.currentTime,length):0;
    seek.disabled=!ready;
    seek.max=ready?Math.ceil(length):1;
    seek.value=Math.floor(position);
    elapsed.textContent=formatSeaTime(position);
    duration.textContent=ready?formatSeaTime(length):'–:––';
    if(ready)seek.setAttribute('aria-valuetext',elapsed.textContent+'、全長 '+duration.textContent);
    else seek.removeAttribute('aria-valuetext');
  }

  function syncPlayer() {
    const playing=!audio.paused && !audio.ended;
    play.setAttribute('aria-label',playing?'一時停止':'再生');
    topBgm.setAttribute('aria-label',playing?'BGMを停止':'BGMを再生');
    $('seaTopBgmIcon').textContent=playing?'■':'▶';
    $('seaTopBgmText').textContent=playing?'BGM 停止':'BGM 再生';
    play.innerHTML=playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3v14H7zm7 0h3v14h-3z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
    stop.disabled=!playing && audio.currentTime===0;
    syncTimeline();
  }

  function startSea(quiet=false) {
    audible=!quiet;
    // A GainNode also makes the slider work on devices that ignore media.volume.
    try {
      const context=AC();
      if(!seaGain) {
        const gain=context.createGain();
        const analyser=context.createAnalyser();
        analyser.fftSize=512;
        analyser.smoothingTimeConstant=.9;
        context.createMediaElementSource(audio).connect(gain).connect(analyser).connect(context.destination);
        seaAnalyser=analyser;
        bands=new Uint8Array(analyser.frequencyBinCount);
        seaGain=gain;
        audio.volume=1;
      }
      if(context.state==='suspended' || context.state==='interrupted')context.resume().catch(()=>{});
    } catch {}
    setLevel(seaLevel ?? audioArchive.volumeLevel());
    audio.muted=bgm.muted;
    return audio.play().catch(error=>{
      if(!quiet && !ocean.hidden && error.name!=='AbortError')setStatus('再生ボタンを押して音楽を聴く');
    });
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
    return seaAnalyser && !audio.paused && !audio.muted && music.open && !ocean.hidden && !document.hidden && !reducedMotion.matches;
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
    audio.pause();
    audio.currentTime=0;
    setStatus();
    syncPlayer();
    stopVisuals();
  }

  play.addEventListener('click',()=>{
    if(ocean.hidden)return;
    if(audio.paused)startSea();
    else audio.pause();
  });
  topBgm.addEventListener('click',()=>{
    if(ocean.hidden)return;
    if(audio.paused||audio.ended)startSea();
    else stopSea();
  });
  stop.addEventListener('click',()=>{
    stopSea();
    play.focus({preventScroll:true});
  });
  volume.addEventListener('input',()=>{
    seaLevel=Number(volume.value)/100;
    setLevel(seaLevel);
  });
  seek.addEventListener('input',()=>{
    if(seek.disabled)return;
    audio.currentTime=Math.min(seek.valueAsNumber,audio.duration);
    syncTimeline();
  });
  for(const event of ['loadedmetadata','durationchange','timeupdate','seeking','loadstart'])audio.addEventListener(event,syncTimeline);
  for(const event of ['play','pause','seeked','ended','emptied','error'])audio.addEventListener(event,syncPlayer);
  for(const event of ['playing','pause','ended','volumechange'])audio.addEventListener(event,syncVisuals);
  reducedMotion.addEventListener('change',syncVisuals);
  document.addEventListener('visibilitychange',syncVisuals);
  audio.addEventListener('playing',()=>setStatus());
  audio.addEventListener('ended',()=>{
    if(ocean.hidden||!audio.ended)return;
    const next=Math.floor(Math.random()*tracks.length);
    if(next===trackIndex){
      audio.currentTime=0;
      startSea();
    }else selectTrack(next,true);
  });
  audio.addEventListener('error',()=>{
    if(!ocean.hidden)setStatus('音源を読み込めませんでした。');
  });
  bgm.addEventListener('volumechange',()=>{
    audio.muted=bgm.muted;
    syncArchiveBgmLevel();
  });

  function rememberMainBgm() {
    if(movieAudioState)movieInventory.close();
    if(!saved){saved={playing:!bgm.paused};bgm.pause();}
  }

  function openGate() {
    rememberMainBgm();
    stopSea();
    boot.hidden=ocean.hidden=true;
    showExtraArchive('ocean');
    gate.hidden=false;
    startArchiveBgm('ocean');
    if(!reducedMotion.matches)diveVideo.preload='auto';
    syncArtRotation();
    archiveOptions[0].focus({preventScroll:true});
  }

  function closeExtra() {
    gate.hidden=ocean.hidden=boot.hidden=true;
    syncArtRotation();
    stopSea();
    stopArchiveBgm();
    if(saved?.playing)playTrack();
    saved=null;
    logo.focus({preventScroll:true});
  }

  async function unlock() {
    if(busy)return;
    busy=true;
    boot.hidden=false;
    rememberMainBgm();
    // Start under the unlock gesture, keeping the track silent during the boot overlay.
    startArchiveBgm('ocean',true);
    $('bootText').textContent='';
    for(const line of ['> SYSTEM SCANNING...','> UNKNOWN DATA FOUND.','> MOUNTING SECRET WORLD...','> ACCESS GRANTED.']){
      const row=document.createElement('div');
      row.textContent=line;
      $('bootText').append(row);
      try{retroClick();}catch{}
      await new Promise(resolve=>setTimeout(resolve,350));
      if(boot.hidden){busy=false;return;}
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
  selectTrack(openingTrack);

  function showExtraArchive(name) {
    const flower=name==='flower';
    gate.dataset.archive=name;
    oceanPortal.hidden=flower;
    flowerPortal.hidden=!flower;
    oceanSummary.hidden=flower;
    flowerSummary.hidden=!flower;
    archiveOptions.forEach(button=>{
      button.setAttribute('aria-pressed',String(button.dataset.archiveOption===name));
    });
  }

  archiveOptions.forEach(button=>{
    button.addEventListener('click',()=>{
      if(gate.hidden||diving)return;
      const name=button.dataset.archiveOption;
      showExtraArchive(name);
      startArchiveBgm(name);
    });
  });

  function syncArchiveBgmLevel() {
    const gain=archiveBgmQuiet?0:audioArchive.volumeLevel()*archiveBgmGain;
    archiveAudio.muted=bgm.muted||(!archiveGain&&!gain);
    if(archiveGain)archiveGain.gain.value=gain;
    else archiveAudio.volume=gain;
  }

  function startArchiveBgm(name,quiet=false) {
    const source=archiveSources[name];
    const changed=archiveAudio.getAttribute('src')!==source;
    const revealing=archiveBgmQuiet&&!quiet;
    archiveBgmQuiet=quiet;
    try {
      const context=AC();
      if(context.state!=='running')context.resume().catch(()=>{});
      if(!archiveGain){
        const gain=context.createGain();
        context.createMediaElementSource(archiveAudio).connect(gain).connect(context.destination);
        archiveGain=gain;
        archiveAudio.volume=1;
      }
    } catch {}
    if(changed){
      archiveAudio.pause();
      archiveAudio.src=source;
    }
    if(changed||revealing)archiveAudio.currentTime=name==='ocean'?openingCueOffset:.18;
    syncArchiveBgmLevel();
    if(archiveAudio.paused)archiveAudio.play().catch(()=>{});
  }

  function stopArchiveBgm() {
    archiveAudio.pause();
    archiveAudio.currentTime=0;
    archiveBgmQuiet=false;
  }

  function playDiveBubbles() {
    if(!sfxEnabled||bgm.muted)return;
    try {
      const context=AC();
      if(context.state!=='running')context.resume().catch(()=>{});
      const start=context.currentTime;
      const master=context.createGain();
      master.gain.value=.55;
      master.connect(context.destination);
      const buffer=context.createBuffer(1,Math.floor(context.sampleRate*2.5),context.sampleRate);
      const samples=buffer.getChannelData(0);
      let noise=0;
      for(let index=0;index<samples.length;index++){
        noise=.96*noise+.04*(Math.random()*2-1);
        samples[index]=noise*3;
      }
      const bed=context.createBufferSource(),filter=context.createBiquadFilter(),bedGain=context.createGain();
      bed.buffer=buffer;
      filter.type='lowpass';
      filter.frequency.setValueAtTime(1300,start);
      filter.frequency.exponentialRampToValueAtTime(180,start+2.3);
      bedGain.gain.setValueAtTime(.001,start);
      bedGain.gain.linearRampToValueAtTime(.33,start+.22);
      bedGain.gain.exponentialRampToValueAtTime(.001,start+2.45);
      bed.connect(filter).connect(bedGain).connect(master);
      bed.start(start);

      for(let index=0;index<24;index++){
        const at=start+.06+index*.087+Math.random()*.045;
        const bubble=context.createOscillator(),gain=context.createGain();
        const frequency=140+Math.random()*490;
        bubble.type='sine';
        bubble.frequency.setValueAtTime(frequency,at);
        bubble.frequency.exponentialRampToValueAtTime(frequency*(1.5+Math.random()),at+.14);
        gain.gain.setValueAtTime(.001,at);
        gain.gain.exponentialRampToValueAtTime(.10+Math.random()*.10,at+.026);
        gain.gain.exponentialRampToValueAtTime(.001,at+.19);
        bubble.connect(gain).connect(master);
        bubble.start(at);
        bubble.stop(at+.20);
      }
      return ()=>master.disconnect();
    } catch {}
  }

  diveVideo.addEventListener('playing',()=>{
    if(diving&&!fx.hidden)fx.setAttribute('data-video','');
  });
  diveVideo.addEventListener('error',()=>fx.removeAttribute('data-video'));

  $('enterSea').addEventListener('click',async ()=>{
    if(diving)return;
    diving=true;
    stopArchiveBgm();
    $('enterSea').disabled=true;
    audio.preload='metadata';
    selectTrack(openingTrack,false);
    startSea(true);
    const playDive=!reducedMotion.matches;
    const stopDiveBubbles=playDive?playDiveBubbles():undefined;
    try {
      if(playDive) {
        fx.querySelectorAll('i').forEach(bubble=>bubble.remove());
        for(let index=0;index<42;index++) {
          const bubble=document.createElement('i'), size=7+Math.random()*38;
          bubble.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;--life:${1.2+Math.random()*1.4}s;--delay:${Math.random()*.85}s;--drift:${(Math.random()-.5)*150}px`;
          fx.append(bubble);
        }
        fx.hidden=false;
        diveVideo.muted=true;
        diveVideo.currentTime=0;
        diveVideo.play().catch(()=>{});
        await fx.animate([{opacity:0},{opacity:1}],{duration:diveFadeIn,fill:'forwards'}).finished;
        await new Promise(resolve=>setTimeout(resolve,diveHold));
      }
      gate.hidden=true;
      ocean.hidden=false;
      ocean.scrollTop=0;
      audio.currentTime=openingCueOffset;
      startSea();
      syncVisuals();
      $('seaBack').focus({preventScroll:true});
      if(!fx.hidden)await fx.animate([{opacity:1},{opacity:0}],{duration:diveFadeOut,fill:'forwards'}).finished;
    } finally {
      fx.hidden=true;
      diveVideo.pause();
      stopDiveBubbles?.();
      fx.removeAttribute('data-video');
      fx.getAnimations().forEach(animation=>animation.cancel());
      $('enterSea').disabled=false;
      diving=false;
      syncArtRotation();
    }
  });

  // Desktop positions preserve the wide composition. Portrait positions follow Zeesh's face.
  const topArt=[
    {file:'ocean-archive.webp', portraitX:'59%'},
    {file:'ocean-top-01.webp', x:'54%', y:'50%', portraitX:'62%'},
    {file:'ocean-top-02.webp', x:'53%', y:'50%', portraitX:'61%'},
    {file:'ocean-top-03.webp', x:'51%', y:'47%', portraitX:'46%'},
    {file:'ocean-top-05.webp?v=8212ea69', x:'54%', y:'45%', portraitX:'52%'}
  ];
  const artFadeLayer=$('seaArtFade');
  const topArtInterval=5000;
  let artFade=null;
  let artTimer=0;

  function syncArtRotation() {
    clearTimeout(artTimer);
    artTimer=0;
    if(reducedMotion.matches||ocean.hidden||diving||document.hidden||oceanPanelOpen())return;
    artTimer=setTimeout(()=>{
      switchTopArt(1);
      syncArtRotation();
    },topArtInterval);
  }
  let selectedArt=0, requestedArt=0, artRequest=0;
  function switchTopArt(step) {
    requestedArt=(requestedArt+step+topArt.length)%topArt.length;
    const index=requestedArt, request=++artRequest;
    const {file,x,y,portraitX}=topArt[index];
    const image=new Image();
    image.onload=()=>{
      if(request!==artRequest)return;
      if(index===selectedArt)return;
      if(!reducedMotion.matches&&!ocean.hidden) {
        artFade?.cancel();
        artFadeLayer.style.background=getComputedStyle(ocean).background;
        artFade=artFadeLayer.animate([{opacity:1},{opacity:0}],{duration:1050,easing:'ease-in-out'});
        artFade.onfinish=()=>{
          artFade=null;
          artFadeLayer.style.removeProperty('background');
        };
      }
      selectedArt=index;
      ocean.style.setProperty('--sea-art-image',`url("${image.src}")`);
      for(const [prop,value] of [['--sea-art-x',x],['--sea-art-y',y],['--sea-art-portrait-x',portraitX]]) {
        if(value)ocean.style.setProperty(prop,value);
        else ocean.style.removeProperty(prop);
      }
    };
    image.onerror=()=>{if(request===artRequest)requestedArt=selectedArt;};
    image.src='images/underground/'+file;
  }
  reducedMotion.addEventListener('change',()=>{
    if(reducedMotion.matches){
      artFade?.cancel();
      artFade=null;
      artFadeLayer.style.removeProperty('background');
    }
    syncArtRotation();
  });
  document.addEventListener('visibilitychange',syncArtRotation);
  syncArtRotation();

  bindHeroSwipe(ocean.querySelector('.sea-entry'),step=>{
    if(ocean.hidden||diving)return;
    switchTopArt(step);
    syncArtRotation();
  });

  $('seaBack').addEventListener('click',openGate);
  function bindPanel(panel,opener,closer,onChange=()=>{}) {
    opener.addEventListener('click',()=>{
      if(panel.open)return;
      panel.showModal();
      syncArtRotation();
      onChange();
    });
    closer.addEventListener('click',()=>panel.close());
    panel.addEventListener('click',event=>{
      if(event.target!==panel)return;
      const {left,right,top,bottom}=panel.getBoundingClientRect();
      if(event.clientX<left || event.clientX>right || event.clientY<top || event.clientY>bottom)panel.close();
    });
    panel.addEventListener('close',()=>{
      if(!ocean.hidden)opener.focus({preventScroll:true});
      syncArtRotation();
      onChange();
    });
  }
  bindPanel(story,$('seaStoryOpen'),$('seaStoryClose'));
  bindPanel(music,$('seaMusicOpen'),$('seaMusicClose'),syncVisuals);
  bindPanel(character,$('seaCharacterOpen'),$('seaCharacterClose'));

  let galleryIndex=0;
  const galleryArt=$('seaGalleryArt'), galleryCount=$('seaGalleryCount');
  function showGalleryArt(index) {
    const count=topArt.length;
    galleryIndex=(index+count)%count;
    galleryArt.src='images/underground/'+topArt[galleryIndex].file;
    galleryArt.alt='海のイラスト '+(galleryIndex+1);
    galleryCount.textContent=[galleryIndex+1,count].map(n=>String(n).padStart(2,'0')).join(' / ');
  }
  const stepGallery=step=>showGalleryArt(galleryIndex+step);
  bindPanel(gallery,$('seaGalleryOpen'),$('seaGalleryClose'),()=>{
    if(gallery.open)showGalleryArt(selectedArt);
  });
  $('seaGalleryPrev').addEventListener('click',()=>stepGallery(-1));
  $('seaGalleryNext').addEventListener('click',()=>stepGallery(1));
  bindHeroSwipe(gallery.querySelector('.sea-gallery-stage'),stepGallery);
  gallery.addEventListener('keydown',event=>{
    if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||
      !['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    stepGallery(event.key==='ArrowLeft'?-1:1);
  });

  const characterTabs=[...character.querySelectorAll('[role="tab"]')];
  let characterIndex=0;
  function selectCharacterCard(index, focus=false) {
    characterIndex=index;
    characterTabs.forEach((tab,i)=>{
      const selected=i===index;
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex=selected?0:-1;
      $(tab.getAttribute('aria-controls')).hidden=!selected;
    });
    if(focus)characterTabs[index].focus();
  }
  function stepCharacterCard(step) {
    const count=characterTabs.length;
    selectCharacterCard((characterIndex+step+count)%count);
  }
  $('seaCharacterPrev').addEventListener('click',()=>stepCharacterCard(-1));
  $('seaCharacterNext').addEventListener('click',()=>stepCharacterCard(1));
  character.addEventListener('keydown',event=>{
    if(event.defaultPrevented || (event.key!=='ArrowLeft'&&event.key!=='ArrowRight'))return;
    event.preventDefault();
    stepCharacterCard(event.key==='ArrowLeft'?-1:1);
  });
  characterTabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>selectCharacterCard(index));
    tab.addEventListener('keydown',event=>{
      const count=characterTabs.length;
      let next;
      if(event.key==='ArrowRight')next=(index+1)%count;
      else if(event.key==='ArrowLeft')next=(index-1+count)%count;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=count-1;
      else return;
      event.preventDefault();
      selectCharacterCard(next,true);
    });
  });

  window.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&saved&&!diving&&!oceanPanelOpen())closeExtra();
  });
  window.addEventListener('keydown',event=>{
    if((saved||busy) && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(event.key) && event.target===document.body) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  },true);
})();
