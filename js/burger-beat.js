(() => {
  'use strict';
  const data=burgerBeatData;
  const directions=['←','↓','↑','→'];
  const keyToLane={ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3};
  const judgements={PERFECT:1000,GREAT:700,GOOD:300,MISS:0};
  const achievementKey='glutenfree:achievement:'+data.id;
  const recordsKey='glutenfree:burger-beat:records';
  const asset=name=>data.assets+name;
  const characterPortrait=(id,expression='normal')=>asset(data.portraitFolder+id+'/'+expression+'.webp');
  const storage={
    get(key){try{return localStorage.getItem(key);}catch{return null;}},
    set(key,value){try{localStorage.setItem(key,value);}catch{}}
  };
  function getRecords(){
    try{ return JSON.parse(storage.get(recordsKey))||{}; }catch{return {};}
  }
  let discovered=storage.get(achievementKey)==='true';
  const dialog=document.createElement('dialog');
  dialog.id='burgerBeat';
  dialog.setAttribute('aria-label','Double Stack Attack! — Burger Beat');
  dialog.innerHTML=`
    <div class="bb-shell">
      <header class="bb-mast"><span class="bb-system-title">GLUTENFREE_ <b>//</b> SECRET GAME 07</span><span class="bb-game-title">DOUBLE STACK ATTACK! <b>//</b> BURGER BEAT</span><button type="button" data-bb-action="exit" aria-label="ゲームを終了">× <span>EXIT</span></button></header>
      <section class="bb-screen bb-boot" data-bb-screen="boot" hidden>
        <span>♪ SIGNAL / 00:07</span>
        <h2>UNKNOWN SIGNAL DETECTED</h2>
        <p>SECRET GAME UNLOCKED</p>
        <button type="button" data-bb-action="title">CONTINUE →</button>
      </section>
      <section class="bb-screen bb-title" data-bb-screen="title" hidden>
        <div class="bb-title-banner">
          <h2><img class="bb-logo" alt="Double Stack Attack! — Burger Beat"></h2>
          <div class="bb-title-info">
            <p class="bb-kicker">NOW SERVING <b>//</b> 4-LANE RHYTHM</p>
            <h3>SELECT CHARACTER</h3>
            <p id="bbSelectStatus" role="status">キャラクターを選ぶとスタート</p>
            <div class="bb-title-meta">
              <button type="button" data-bb-action="how">HOW TO PLAY</button>
              <button type="button" data-bb-action="watch">プレイを見る</button>
              <p class="bb-record">HIGH SCORE <strong>000000</strong></p>
            </div>
          </div>
        </div>
        <div class="bb-roster" role="group" aria-label="キャラクター選択"></div>
      </section>
      <section class="bb-screen bb-how" data-bb-screen="how" hidden>
        <p class="bb-kicker">01 <b>//</b> KITCHEN TRAINING</p>
        <h2>HOW TO PLAY</h2>
        <div class="bb-demo" aria-hidden="true">${directions.map(d=>'<kbd>'+d+'</kbd>').join('')}</div>
        <p>具材がラインに重なった瞬間に、同じ方向のキーを押すか、画面下のボタンをタップ。</p>
        <p>同時に落ちてくる具材は同時押し。失敗しても最後まで遊べます。</p>
        <div class="bb-menu"><button type="button" class="bb-primary" data-bb-action="title">← CHARACTER SELECT</button></div>
      </section>
      <section class="bb-screen bb-watch" data-bb-screen="watch" hidden>
        <div class="bb-watch-heading">
          <h2>お手本プレイ</h2>
          <button type="button" data-bb-action="backFromWatch">← キャラクター選択</button>
        </div>
        <video controls playsinline preload="none" aria-label="Burger Beatのお手本プレイ。ノーツ音は実録のスレイベル"></video>
        <p class="bb-watch-status" role="status"></p>
      </section>
      <section class="bb-screen bb-game" data-bb-screen="game" hidden>
        <div class="bb-scoreboard">
          <div><span>SCORE</span><strong id="bbScore">000000</strong></div>
          <div><span>COMBO</span><strong id="bbCombo">×0</strong></div>
          <button type="button" data-bb-action="pause" aria-label="一時停止">Ⅱ</button>
          <progress id="bbProgress" value="0" max="1" aria-label="曲の進行"></progress>
        </div>
        <div class="bb-play-grid">
          <div class="bb-play-left">
            <div id="bbField" aria-hidden="true">
              <div class="bb-lane-grid"><i></i><i></i><i></i><i></i></div>
              <div id="bbNoteLayer"></div><div class="bb-target"></div>
              <div id="bbJudgement"></div>
            </div>
            <div class="bb-pads">${directions.map((d,i)=>'<button type="button" data-lane="'+i+'" aria-label="'+['左','下','上','右'][i]+'">'+d+'</button>').join('')}</div>
          </div>
          <aside class="bb-game-side" aria-hidden="true">
            <div class="bb-order"><span>ORDER / LIVE</span><strong id="bbMilestone">STACK IT UP!</strong></div>
            <div class="bb-plate"><div id="bbStack"></div><div id="bbFive" hidden></div></div>
            <div class="bb-chef"><img id="bbFace" alt=""><span id="bbReaction"></span></div>
            <span id="bbCue"></span>
          </aside>
        </div>
        <div id="bbCurtain" class="bb-curtain" hidden>
          <p id="bbStatus" role="status"></p>
          <button type="button" class="bb-primary" data-bb-action="resume">▶ RESUME</button>
          <button type="button" data-bb-action="title">BACK TO TITLE</button>
        </div>
      </section>
      <section class="bb-screen bb-results" data-bb-screen="results" hidden>
        <div class="bb-results-art"><img id="bbResultBurger" alt="完成したバーガー"></div>
        <div>
          <p class="bb-kicker">ORDER COMPLETE!</p>
          <h2><span id="bbRank"></span> <span id="bbResultTitle"></span></h2>
          <p class="bb-speech" id="bbResultLine"></p>
          <dl id="bbResultStats"></dl>
          <div class="bb-menu">
            <button type="button" class="bb-primary" data-bb-action="start">↻ RETRY</button>
            <button type="button" data-bb-action="title" aria-describedby="bbContinueHint">CONTINUE →</button>
            <button type="button" data-bb-action="exit">EXIT</button>
            <span id="bbContinueHint" hidden>キャラクター選択に戻る</span>
          </div>
        </div>
      </section>
    </div>`;
  document.body.append(dialog);
  const $=selector=>dialog.querySelector(selector);
  const demoVideo=$('.bb-watch video');
  const compactMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const controls=[...dialog.querySelectorAll('[data-lane]')];
  const trackVolume=document.getElementById('archiveVolume');
  const absTrack=new URL(data.ghostTrack,document.baseURI).href;
  $('.bb-logo').src=asset('logo.webp');
  const roster=characters.map(({name,displayName,color})=>{
    const id=name.toLowerCase();
    return {id,displayName,color};
  });
  for(const character of roster){
    const button=document.createElement('button');
    button.type='button';
    button.className='bb-character';
    button.dataset.character=character.id;
    button.style.setProperty('--chef-accent',character.color);
    const portrait=new Image();
    portrait.alt='';
    portrait.loading='lazy';
    portrait.src=characterPortrait(character.id);
    const name=document.createElement('span');
    name.textContent=character.displayName;
    button.append(portrait,name);
    $('.bb-roster').append(button);
  }
  const musicGain=()=>bgm.muted?0:Number(trackVolume.value)/100;
  let mode='idle', session, saved, bootTimer, frame, previousFocus;
  let source, output, cachedChart, cachedBuffer, chart, buffer, run;
  let selected, speech, speechTimer, voicePlayer;
  let segmentOffset=0, segmentStarted=0, countEnds=0, countValue, attempt=0, effectAudio;
  const effectClock=()=>performance.now();
  function clock(at=effectClock()){
    if(!source)return segmentOffset;
    const context=AC();
    const timestamp=context.getOutputTimestamp?.();
    // Project the output-device clock onto the input event's time, when supported.
    const audioTime=timestamp?.performanceTime>0
      ?Math.min(context.currentTime,timestamp.contextTime+(at-timestamp.performanceTime)/1000)
      :context.currentTime;
    return segmentOffset+Math.max(0,audioTime-segmentStarted);
  }
  const point=n=>Math.round(n).toString().padStart(6,'0');
  const flashUntil=[0,0,0,0];
  let resultAt=0;
  function cue(name,override){
    const sound=override??data.sounds[name];
    const volume=musicGain();
    if(!sfxEnabled||!volume||!sound)return;
    try{
      if(typeof sound==='string'){
        effectAudio?.pause();
        effectAudio=new Audio(sound);
        effectAudio.volume=Math.min(1,volume*2);
        effectAudio.play().catch(()=>{});
      }else{
        const ac=AC();
        if(ac.state==='running')playMenuTones(ac,sound[0],sound[1],sound[2],Math.max(.0002,sound[3]*volume),0,'triangle');
      }
    }catch{}
  }
  function stopSpeech(){
    clearTimeout(speechTimer);
    if(speech){
      const current=speech;
      speech=null;
      current.controller.abort();
      current.audio.pause();
    }
  }
  function speak(character,clip,onDone){
    if(!character||!sfxEnabled||!musicGain()){
      onDone?.();
      return false;
    }
    stopSpeech();
    // Reuse the media element first unlocked by character selection.
    const audio=voicePlayer??=new Audio();
    const controller=new AbortController();
    const current={audio,controller};
    speech=current;
    audio.src=data.characterVoices+character.id+'/'+clip.toLowerCase()+'.mp3';
    audio.muted=false;
    audio.volume=Math.min(1,musicGain()*3.4);
    const finish=()=>{
      if(speech!==current)return;
      stopSpeech();
      onDone?.();
    };
    audio.addEventListener('ended',finish,{once:true,signal:controller.signal});
    audio.addEventListener('error',finish,{once:true,signal:controller.signal});
    // A failed or stalled asset must not block the game.
    speechTimer=setTimeout(finish,12000);
    audio.play().catch(finish);
    return true;
  }
  function choose(id){
    if(mode!=='title')return;
    const character=roster.find(member=>member.id===id);
    if(!character)return;
    selected=character;
    mode='selecting';
    dialog.dataset.chef=id;
    for(const button of dialog.querySelectorAll('.bb-character,[data-bb-action="how"]')){
      const chosen=button.dataset.character===id;
      button.classList.toggle('bb-selected',chosen);
      if(chosen)button.querySelector('img').src=characterPortrait(id,'happy');
      button.disabled=true;
    }
    $('#bbSelectStatus').textContent=character.displayName+' / READY!';
    try{AC().resume().catch(()=>{});}catch{}
    speak(character,'select',()=>{
      if(mode==='selecting'&&dialog.open)start();
    });
  }
  function screen(name){
    for(const element of dialog.querySelectorAll('[data-bb-screen]'))element.hidden=element.dataset.bbScreen!==name;
    dialog.dataset.screen=name;
  }
  function hideCurtain(){
    $('#bbCurtain').hidden=true;
  }
  function showCurtain(text,kind){
    $('#bbCurtain').hidden=false;
    $('#bbCurtain').dataset.kind=kind;
    $('#bbStatus').textContent=text;
    const resume=$('[data-bb-action="resume"]');
    resume.hidden=kind!=='paused';
    $('#bbCurtain [data-bb-action="title"]').hidden=kind==='countdown'||kind==='loading';
    if(kind==='paused')resume.focus();
  }
  function stopSource(){
    if(!source)return;
    const ended=source;
    source=null;
    ended.onended=null;
    try{ended.stop();}catch{}
    ended.disconnect();
  }
  function resetPlayback(){
    attempt++;
    clearTimeout(bootTimer);
    stopSpeech();
    cancelAnimationFrame(frame);
    stopSource();
    segmentOffset=0;
    resultAt=0;
    frame=0;
    hideCurtain();
    effectAudio?.pause();
    effectAudio=null;
    if(demoVideo.hasAttribute('src')){
      demoVideo.pause();
      demoVideo.removeAttribute('src');
      demoVideo.load();
    }
  }
  function title(){
    resetPlayback();
    mode='title';
    selected=null;
    delete dialog.dataset.chef;
    screen('title');
    for(const button of dialog.querySelectorAll('.bb-character,[data-bb-action="how"]')){
      button.disabled=false;
      if(button.classList.contains('bb-selected')){
        button.querySelector('img').src=characterPortrait(button.dataset.character);
        button.classList.remove('bb-selected');
      }
    }
    $('#bbSelectStatus').textContent='キャラクターを選ぶとスタート';
    $('.bb-record strong').textContent=point(getRecords().score||0);
    $('.bb-character').focus();
  }
  function watch(){
    resetPlayback();
    mode='watch';
    screen('watch');
    const status=$('.bb-watch-status');
    status.textContent='';
    demoVideo.src='video/burger-beat/demo-sleigh.mp4';
    $('[data-bb-action="backFromWatch"]').focus();
    demoVideo.play().catch(error=>{
      if(mode==='watch'&&error.name==='NotAllowedError'){
        status.textContent='再生ボタンを押して、もう一度お試しください。';
      }
    });
  }
  function backFromWatch(){
    title();
    $('[data-bb-action="watch"]').focus();
  }
  function isInArchive(control){
    return Boolean(control?.closest('#music')||activeSection==='music');
  }
  function open(control){
    if(!isInArchive(control)||dialog.open||document.querySelector('dialog[open]')||temporaryBgm||movieAudioState)return;
    if(document.querySelector('#extraGate:not([hidden]),#extraWorld:not([hidden]),#extraBoot:not([hidden])'))return;
    previousFocus=control??document.activeElement;
    saved={index:currentTrack,time:bgm.currentTime,playing:!bgm.paused&&!bgm.ended};
    bgm.pause();
    characterVoice.pause();
    session=new AbortController();
    const {signal}=session;
    document.addEventListener('keydown',handleKey,{capture:true,signal});
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden&&mode==='watch')demoVideo.pause();
      if(document.hidden&&['playing','countdown','loading','finish'].includes(mode))pause();
    },{signal});
    window.addEventListener('hashchange',()=>{if(location.hash!=='#music')exit(false);},{signal});
    window.addEventListener('pagehide',()=>exit(false),{signal});
    try{AC().resume().catch(()=>{});}catch{}
    dialog.showModal();
    document.body.classList.add('bb-open');
    if(!discovered){
      discovered=true;
      storage.set(achievementKey,'true');
      document.dispatchEvent(new CustomEvent('site:secret-unlocked',{detail:{id:data.id}}));
      screen('boot');
      mode='boot';
      cue('boot');
      $('.bb-boot button').focus();
      bootTimer=setTimeout(()=>{
        if(mode!=='boot')return;
        title();
        if(data.introVoice)cue(null,data.introVoice);
      },compactMotion.matches?800:1450);
    }else title();
  }
  function exit(keepLocation=true){
    if(!saved)return;
    const snapshot=saved;
    saved=null;
    session?.abort();
    resetPlayback();
    output?.disconnect();
    output=null;
    mode='idle';
    if(dialog.open)dialog.close();
    document.body.classList.remove('bb-open');
    if(currentTrack!==snapshot.index)loadTrack(snapshot.index);
    if(Math.abs(bgm.currentTime-snapshot.time)>.01)bgm.currentTime=snapshot.time;
    if(snapshot.playing)playTrack();
    if(keepLocation&&location.hash!=='#music')navigate('#music');
    if(keepLocation)(previousFocus?.isConnected?previousFocus:document.getElementById('soundTestPlay')).focus({preventScroll:true});
  }
  async function getChart(){
    if(!cachedChart){
      cachedChart=fetch(data.chart).then(r=>{
        if(!r.ok)throw new Error('chart');
        return r.json();
      }).then(spec=>{
        const length=spec.end-spec.start;
        if(!(spec.start>=0&&length>0&&spec.approach>0)||!Array.isArray(spec.notes)||!spec.notes.length)throw new Error('chart');
        const notes=spec.notes.map(n=>{
          if(!(Number.isFinite(n.time)&&n.time>=0&&n.time+.18<length&&Number.isInteger(n.lane)&&n.lane>=0&&n.lane<=3&&Object.hasOwn(data.ingredients,n.ingredient)))throw new Error('note');
          return n;
        }).sort((a,b)=>a.time-b.time);
        return {...spec,length,notes,cues:[...(spec.cues||[])].sort((a,b)=>a.time-b.time)};
      }).catch(err=>{cachedChart=null;throw err;});
    }
    return cachedChart;
  }
  async function getBuffer(){
    if(!cachedBuffer){
      cachedBuffer=fetch(data.track).then(r=>{
        if(!r.ok)throw new Error('audio');
        return r.arrayBuffer();
      }).then(bytes=>AC().decodeAudioData(bytes)).catch(err=>{cachedBuffer=null;throw err;});
    }
    return cachedBuffer;
  }
  function setFace(face,reaction=face){
    const image=$('#bbFace');
    const url=characterPortrait(selected.id,face);
    if(image.getAttribute('src')!==url)image.src=url;
    const line=(data.dialogue[selected.id]??data.dialogue.midori).play[reaction];
    const bubble=$('#bbReaction');
    if(bubble.textContent!==line)bubble.textContent=line;
  }
  function buildRun(){
    run={score:0,combo:0,maxCombo:0,missStreak:0,cueIndex:0,counts:{PERFECT:0,GREAT:0,GOOD:0,MISS:0},notes:[],layers:1};
    flashUntil.fill(0);
    $('#bbNoteLayer').replaceChildren();
    for(const n of chart.notes){
      const element=document.createElement('div');
      element.className='bb-note';
      element.hidden=true;
      element.style.setProperty('--lane',n.lane);
      if(n.special)element.classList.add('bb-special');
      const image=new Image();
      image.src=asset(data.ingredients[n.ingredient]);
      image.alt='';
      const arrow=document.createElement('span');
      arrow.textContent=directions[n.lane];
      element.append(image,arrow);
      $('#bbNoteLayer').append(element);
      run.notes.push({...n,element,judged:false});
    }
    const base=new Image();
    base.alt='';
    base.src=asset(data.ingredients.bunBottom);
    $('#bbStack').replaceChildren(base);
    $('#bbStack').style.setProperty('--stack-grow',1);
    $('#bbFive').hidden=true;
    $('#bbFive').replaceChildren();
    setFace('normal');
    $('#bbCue').textContent='';
    $('#bbJudgement').textContent='';
    $('#bbMilestone').textContent='STACK IT UP!';
    $('#bbField').dataset.effect='';
    syncHud(0);
  }
  async function start(){
    if(!selected){title();return;}
    resetPlayback();
    run=null;
    const token=attempt;
    mode='loading';
    screen('game');
    showCurtain('LOADING THE GRILL…','loading');
    try{
      const ready=AC().resume();
      [chart,buffer]=await Promise.all([getChart(),getBuffer(),ready]);
      if(token!==attempt||!dialog.open||mode!=='loading')return;
      if(chart.end>buffer.duration)throw new Error('clip');
      buildRun();
      if(document.hidden){mode='paused';showCurtain('PAUSED','paused');}
      else countdown(3);
    }catch{
      if(token===attempt&&dialog.open){
        mode='error';
        showCurtain('音源を読み込めませんでした。タイトルからもう一度お試しください。','error');
      }
    }
  }
  function countdown(seconds){
    if(!buffer||!run){start();return;}
    mode='countdown';
    countEnds=effectClock()+seconds*1000;
    countValue=undefined;
    showCurtain(String(seconds),'countdown');
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(paint);
  }
  function play(){
    try{
      const ac=AC();
      if(ac.state!=='running'){pause();return;}
      if(!output){output=ac.createGain();output.connect(ac.destination);}
      output.gain.value=musicGain();
      source=ac.createBufferSource();
      source.buffer=buffer;
      source.connect(output);
      segmentStarted=ac.currentTime;
      source.start(segmentStarted,chart.start+segmentOffset,chart.length-segmentOffset);
      source.onended=()=>{
        if(mode!=='playing')return;
        stopSource();
        segmentOffset=chart.length;
        finish();
      };
      mode='playing';
      hideCurtain();
      dialog.focus({preventScroll:true});
      $('#bbJudgement').textContent='START!';
      $('#bbJudgement').dataset.mark='';
      run.judgementEnd=effectClock()+360;
      cue('start');
    }catch{
      mode='error';
      stopSource();
      showCurtain('音源を再生できませんでした。','error');
    }
  }
  function pause(){
    if(!['countdown','playing','loading','finish'].includes(mode))return;
    if(mode==='playing')segmentOffset=Math.min(clock(),chart.length);
    if(mode==='finish'){results();return;}
    mode='paused';
    cancelAnimationFrame(frame);
    stopSource();
    showCurtain('PAUSED','paused');
  }
  async function resume(){
    if(mode!=='paused')return;
    const token=attempt;
    if(!run||!buffer||segmentOffset>=chart?.length){start();return;}
    try{
      await AC().resume();
      if(token===attempt&&mode==='paused'&&!document.hidden)countdown(2);
    }catch{}
  }
  function syncHud(t){
    $('#bbScore').textContent=point(run.score);
    $('#bbCombo').textContent='×'+run.combo;
    $('#bbProgress').value=Math.min(1,t/chart.length);
  }
  function stack(note){
    const container=$('#bbStack');
    if(container.childElementCount>11)container.children[1].remove();
    const layer=new Image();
    layer.src=asset(data.ingredients[note.ingredient]);
    layer.alt='';
    layer.className='bb-layer';
    container.append(layer);
    container.style.setProperty('--stack-grow',1+Math.min(run.combo,36)*.012);
    if(!compactMotion.matches){
      const origin=note.element.getBoundingClientRect();
      const finish=layer.getBoundingClientRect();
      if(origin.width&&finish.width){
        layer.animate([{translate:`${origin.left-finish.left}px ${origin.top-finish.top}px`,scale:.54,opacity:.45},
          {translate:'0 0',scale:1,opacity:1}],{duration:280,easing:'ease-out'});
      }
    }
  }
  function judge(note,mark){
    if(note?.judged)return;
    if(mark!=='MISS'&&note)stack(note);
    if(note){note.judged=true;note.element.hidden=true;}
    if(note)run.counts[mark]++;
    $('#bbJudgement').textContent=mark;
    $('#bbJudgement').dataset.mark=mark;
    run.judgementEnd=effectClock()+460;
    if(mark==='MISS'){
      if(note||run.combo)cue(mark);
      run.combo=0;
      run.missStreak++;
      setFace('worried',run.missStreak>=3?'streak':'worried');
      const pile=$('#bbStack');
      pile.style.setProperty('--stack-grow',1);
      if(!compactMotion.matches)for(const [i,layer] of [...pile.children].slice(-3).entries()){
        layer.animate([{translate:'0 0'},{translate:`${(i-1)*18}px -12px`,opacity:.4},{translate:'0 0',opacity:1}],{duration:260});
      }
    }else{
      run.score+=judgements[mark];
      run.combo++;
      run.maxCombo=Math.max(run.maxCombo,run.combo);
      run.missStreak=0;
      if(data.milestones[run.combo]){
        const milestone=$('#bbMilestone');
        milestone.textContent=data.milestones[run.combo]+'!';
        if(!compactMotion.matches)milestone.animate([{scale:1.18,color:'#fff4ac'},{scale:1}],{duration:360});
        cue('combo');
      }else cue(mark);
      if(run.combo>=10)setFace('excited');
      else if(run.combo>=3)setFace('happy');
      else setFace('normal');
    }
    syncHud(clock());
  }
  function hit(lane,at){
    if(mode!=='playing')return;
    flashUntil[lane]=effectClock()+130;
    controls[lane].classList.add('bb-pressed');
    const time=clock(at);
    let chosen, best=.180001;
    for(const note of run.notes){
      if(note.judged||note.lane!==lane)continue;
      const error=Math.abs(note.time-time);
      if(error<best){best=error;chosen=note;}
    }
    const mark=best<=.060001?'PERFECT':best<=.120001?'GREAT':'GOOD';
    if(chosen)judge(chosen,mark);
    else if(run.combo)judge(null,'MISS');
  }
  function handleKey(event){
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    if(mode==='playing'&&Object.hasOwn(keyToLane,event.key)){
      event.preventDefault();
      event.stopImmediatePropagation();
      if(!event.repeat)hit(keyToLane[event.key],event.timeStamp);
    }else if(event.key==='Escape'&&['playing','countdown','loading'].includes(mode)){
      event.preventDefault();
      event.stopImmediatePropagation();
      pause();
    }
  }
  function showFive(){
    const five=$('#bbFive');
    if(!five.hidden)return;
    five.hidden=false;
    five.replaceChildren(...Array.from({length:5},()=>{
      const image=new Image();
      image.alt='';
      image.src=asset('single.webp');
      return image;
    }));
  }
  function paint(now){
    if(mode==='countdown'){
      const step=Math.ceil((countEnds-now)/1000);
      if(step>0){
        if(step!==countValue){countValue=step;$('#bbStatus').textContent=String(step);cue('tick');}
      }else play();
    }
    if(mode==='playing'){
      const t=clock();
      if(t>=chart.length){finish();return;}
      for(const note of run.notes){
        if(note.judged)continue;
        const delta=note.time-t;
        if(delta<-.180001){judge(note,'MISS');continue;}
        const show=delta<=chart.approach;
        note.element.hidden=!show;
        if(show)note.element.style.setProperty('--note-y',Math.min(91,82-82*delta/chart.approach)+'%');
      }
      while(run.cueIndex<chart.cues.length&&t>=chart.cues[run.cueIndex].time){
        const lyric=chart.cues[run.cueIndex++];
        $('#bbCue').textContent=lyric.text;
        $('#bbField').dataset.effect=lyric.effect;
        if(lyric.effect==='bite')setFace('excited','bite');
        if(lyric.effect==='five')showFive();
      }
      if(run.judgementEnd<=now)$('#bbJudgement').textContent='';
      controls.forEach((pad,i)=>pad.classList.toggle('bb-pressed',flashUntil[i]>now));
      syncHud(t);
    }
    if(mode==='finish'&&now>=resultAt){results();return;}
    if(['playing','countdown','finish'].includes(mode))frame=requestAnimationFrame(paint);
  }
  function finish(){
    if(mode!=='playing')return;
    stopSource();
    for(const note of run.notes)if(!note.judged)judge(note,'MISS');
    syncHud(chart.length);
    showFive();
    mode='finish';
    resultAt=effectClock()+(compactMotion.matches?300:750);
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(paint);
  }
  function results(){
    const accuracy=run.score/(run.notes.length*1000);
    const ranks=['D','C','B','A','S'];
    const rank=accuracy>=.95?'S':accuracy>=.85?'A':accuracy>=.70?'B':accuracy>=.50?'C':'D';
    const old=getRecords();
    const record={score:Math.max(run.score,old.score||0),combo:Math.max(run.maxCombo,old.combo||0),
      rank:ranks.indexOf(old.rank)>ranks.indexOf(rank)?old.rank:rank};
    storage.set(recordsKey,JSON.stringify(record));
    const [label,burger]=data.results[rank];
    $('#bbRank').textContent=rank;
    $('#bbResultTitle').textContent=label;
    $('#bbResultLine').textContent=(data.dialogue[selected.id]??data.dialogue.midori).rank[rank];
    $('#bbResultBurger').src=asset(burger+'.webp');
    const stats={SCORE:point(run.score),ACCURACY:(accuracy*100).toFixed(1)+'%','MAX COMBO':run.maxCombo,...run.counts,'HIGH SCORE':point(record.score)};
    const list=$('#bbResultStats');
    list.replaceChildren();
    for(const [name,value] of Object.entries(stats)){
      const row=document.createElement('div'), key=document.createElement('dt'), amount=document.createElement('dd');
      key.textContent=name;amount.textContent=value;
      row.append(key,amount);list.append(row);
    }
    mode='results';
    screen('results');
    if(!speak(selected,rank))cue('results');
    $('.bb-results [data-bb-action="start"]').focus();
  }
  controls.forEach((pad,i)=>{
    pad.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      event.preventDefault();
      hit(i,event.timeStamp);
    });
    pad.addEventListener('click',event=>{if(event.detail===0)hit(i,event.timeStamp);});
  });
  dialog.addEventListener('click',event=>{
    const character=event.target.closest('.bb-character')?.dataset.character;
    if(character){choose(character);return;}
    const action=event.target.closest('[data-bb-action]')?.dataset.bbAction;
    if(!action)return;
    if(action==='how'){mode='how';screen('how');$('.bb-how .bb-primary').focus();}
    else ({title,watch,backFromWatch,start,pause,resume,exit:()=>exit()})[action]?.();
  });
  dialog.addEventListener('cancel',event=>{
    event.preventDefault();
    if(mode==='watch')backFromWatch();
    else exit();
  });
  demoVideo.addEventListener('playing',()=>{$('.bb-watch-status').textContent='';});
  demoVideo.addEventListener('error',()=>{
    if(mode==='watch')$('.bb-watch-status').textContent='動画を読み込めませんでした。';
  });
  dialog.addEventListener('close',()=>{if(saved&&!dialog.open)exit();});
  const syncVolume=()=>{
    if(output)output.gain.value=musicGain();
    if(speech){
      speech.audio.muted=bgm.muted;
      speech.audio.volume=Math.min(1,musicGain()*3.4);
    }
  };
  trackVolume.addEventListener('input',syncVolume);
  bgm.addEventListener('volumechange',syncVolume);
  document.addEventListener('site:manual-music-pause',({detail})=>{
    if(!detail||detail.src!==absTrack)return;
    // The archive truncates seconds, so accept every moment it displays 0:07.
    if(detail.time>=6.5&&detail.time<8)open(detail.control);
  });
  window.burgerBeat={isOpen:()=>Boolean(saved)};
})();
