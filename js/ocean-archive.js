(() => {
  const $=id=>document.getElementById(id);
  const logo=document.querySelector('.logo');
  const gate=$('extraGate'), ocean=$('extraWorld'), boot=$('extraBoot'), fx=$('diveFX');
  const audio=$('seaAudio'), play=$('seaPlay'), stop=$('seaStop'), volume=$('seaVolume'), readout=$('seaVolumeReadout');
  const status=$('seaPlayerStatus');
  let taps=0, last=0, busy=false, diving=false, saved=null;
  let seaLevel, seaGain, audible=false;

  function setStatus(text='') {
    status.textContent=text;
    status.hidden=!text;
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
      if(!seaGain) {
        const gain=context.createGain();
        context.createMediaElementSource(audio).connect(gain);
        gain.connect(context.destination);
        seaGain=gain;
        audio.volume=1;
      }
      if(context.state==='suspended' || context.state==='interrupted')context.resume().catch(()=>{});
    } catch {}
    setLevel(seaLevel ?? bgm.volume);
    audio.muted=bgm.muted;
    return audio.play().catch(error=>{
      if(!quiet && !ocean.hidden && error.name!=='AbortError')setStatus('再生ボタンを押して音楽を聴く');
    });
  }

  function stopSea() {
    audio.pause();
    audio.currentTime=0;
    setStatus();
    syncPlayer();
  }

  play.addEventListener('click',()=>{
    if(ocean.hidden)return;
    if(audio.paused)startSea();
    else audio.pause();
  });
  stop.addEventListener('click',()=>{
    stopSea();
    play.focus({preventScroll:true});
  });
  volume.addEventListener('input',()=>{
    seaLevel=Number(volume.value)/100;
    setLevel(seaLevel);
  });
  for(const event of ['play','pause','seeked','ended','error'])audio.addEventListener(event,syncPlayer);
  audio.addEventListener('playing',()=>setStatus());
  audio.addEventListener('error',()=>{
    if(!ocean.hidden)setStatus('音源を読み込めませんでした。');
  });
  bgm.addEventListener('volumechange',()=>{audio.muted=bgm.muted;});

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
  $('seaTalk').addEventListener('click',()=>{
    const lines=['遠くから、微かな旋律が聞こえる。','光の粒が、静かに漂っている。','ここにはまだ、知らない物語がある。'];
    $('seaLine').textContent=lines[Math.floor(Math.random()*lines.length)];
  });

  window.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&saved&&!diving)closeExtra();
  });
  window.addEventListener('keydown',event=>{
    if((saved||busy) && ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(event.key) && event.target===document.body) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  },true);
})();
