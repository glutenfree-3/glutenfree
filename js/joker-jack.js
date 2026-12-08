(() => {
  const config=jokerJackData;
  const root=document.body;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey='glutenfree:achievement:'+config.id;
  let earned=false;
  try { earned=localStorage.getItem(storageKey)==='true'; } catch {}
  const timers=new Set(), effectTimers=new Set(), restored=[];
  let heroRotation, openingImage, movieQuipTimer, releaseVoiceDuck, recoveryTimedOut;
  let originalActionPose;
  let phase='idle', origin, mode=false, effects, voice, effectAudio, deadline=0, clockTimer, limitTimer, runNumber=0;
  const node=(tag,className,text)=>{
    const el=document.createElement(tag);
    if(className)el.className=className;
    if(text!==undefined)el.textContent=text;
    return el;
  };
  function button(text,click,cls){
    const b=node('button',cls,text);
    b.type='button';
    b.addEventListener('click',click);
    return b;
  }
  function asset(src,className,alt=''){
    const item=node('img',className);
    item.src=src;
    item.alt=alt;
    item.draggable=false;
    return item;
  }
  function setTimer(group,cb,delay){
    const timer=setTimeout(()=>{group.delete(timer);cb();},delay);
    group.add(timer);
  }
  function clearTimers(group){
    for(const timer of group)clearTimeout(timer);
    group.clear();
  }
  const later=(callback,delay)=>setTimer(timers,callback,delay);
  const effectLater=(callback,delay)=>setTimer(effectTimers,callback,delay);
  const hero=node('section','jack-hero');
  hero.hidden=true;
  const admin=node('button','jack-admin');
  admin.type='button';
  admin.hidden=true;
  const clock=node('span','jack-clock');
  clock.setAttribute('aria-hidden','true');
  admin.append(node('strong','','管理人を呼ぶ'),node('small','','CALL ORIGINAL ADMIN'),clock);
  admin.addEventListener('click',()=>requestRecovery());
  document.querySelector('.site-header').append(admin);
  document.getElementById('home').append(hero);
  const layer=node('div','jack-effects');
  layer.setAttribute('aria-hidden','true');
  root.append(layer);
  const result=node('p','jack-result');
  result.setAttribute('role','status');
  result.hidden=true;
  root.append(result);
  const overlay=node('dialog','jack-transition');
  overlay.setAttribute('aria-label','JOKER JACK');
  const panel=node('div','jack-transition-shell');
  const artBox=node('div','jack-card-stage');
  const logs=node('div','jack-log');
  logs.setAttribute('role','log');
  const kicker=node('p','jack-kicker');
  const headline=node('h2','jack-transition-title');
  const quote=node('p','jack-transition-quote');
  const transitionControls=node('div','jack-transition-controls');
  const skip=button('演出をスキップ',skipTransition,'jack-skip');
  const exit=button('即時終了',()=>restoreImmediately(false),'jack-exit');
  transitionControls.append(skip,exit);
  panel.append(artBox,kicker,headline,logs,quote,transitionControls);
  overlay.append(panel);
  root.append(overlay);

  function matchesCard(src){
    try {return decodeURI(src)===decodeURI(config.cardSource);}
    catch {return false;}
  }
  function unlock(){
    if(earned)return;
    earned=true;
    try {localStorage.setItem(storageKey,'true');} catch {}
    document.dispatchEvent(new CustomEvent('site:secret-unlocked',{detail:{id:config.id}}));
  }

  function playTone(name){
    if(!sfxEnabled || bgm.muted || !audioArchive.volumeLevel())return;
    const sound=config.sounds[name];
    if(!sound)return;
    effectAudio?.pause();
    if(sound.src){
      effectAudio=new Audio(sound.src);
      effectAudio.volume=audioArchive.volumeLevel();
      effectAudio.play().catch(()=>{});
      return;
    }
    if(!(window.AudioContext||window.webkitAudioContext))return;
    const generation=runNumber;
    try {
      const context=AC();
      const play=()=>{
        if(generation!==runNumber||!phase.startsWith(name)||!sfxEnabled||bgm.muted||!audioArchive.volumeLevel())return;
        playMenuTones(context,sound.notes,sound.spacing,sound.tail,sound.gain*audioArchive.volumeLevel(),0,sound.waveform);
      };
      if(context.state==='running')play();
      else context.resume().then(play).catch(()=>{});
    } catch {}
  }
  function stopVoice(){
    releaseVoiceDuck?.();
    releaseVoiceDuck=null;
    if(voice){
      voice.pause();
      voice=null;
    }
  }
  function say(src,onPlayFailure){
    stopVoice();
    if(!src||!sfxEnabled||bgm.muted||!audioArchive.volumeLevel())return;
    characterVoice.pause();
    audioArchive.enableAnalysis();
    voice=new Audio(src);
    releaseVoiceDuck=audioArchive.watchVoiceDucking(voice,phase==='exit-screen'?{level:.36, release:1.7}:{});
    voice.volume=Math.min(.9,audioArchive.volumeLevel()*3.4);
    voice.play().catch(()=>onPlayFailure?.());
    return voice;
  }
  bgm.addEventListener('volumechange',()=>{
    if(effectAudio){
      if(bgm.muted||!audioArchive.volumeLevel())effectAudio.pause();
      else effectAudio.volume=audioArchive.volumeLevel();
    }
    if(!voice)return;
    if(bgm.muted||!audioArchive.volumeLevel())stopVoice();
    else voice.volume=Math.min(.9,audioArchive.volumeLevel()*3.4);
  });
  document.getElementById('sfxToggle').addEventListener('click',()=>{if(!sfxEnabled){stopVoice();effectAudio?.pause();}});
  characterVoice.addEventListener('play',stopVoice);
  document.getElementById('midoriTerminal').addEventListener('click',stopVoice);
  function updateClock(){
    if(!deadline||!mode)return;
    const remaining=deadline-Date.now();
    const seconds=Math.max(0,Math.ceil(remaining/1000));
    clock.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
    if(seconds===0)requestRecovery(true);
  }
  function startClock(){
    deadline=Date.now()+config.durationMs;
    updateClock();
    clockTimer=setInterval(updateClock,250);
    limitTimer=setTimeout(updateClock,config.durationMs);
  }
  // The audio clock owns the handoff so a slow start never cuts off the final line.
  bgm.addEventListener('ended',()=>{
    if(!mode || !temporaryBgm)return;
    if(phase==='active')restoreImmediately(true,true,true);
    else if(phase==='recovery')finishRecovery();
  });
  document.addEventListener('visibilitychange',updateClock);
  window.addEventListener('focus',updateClock);

  function addLog(line){
    const p=node('p','',line);
    logs.append(p);
    logs.scrollTop=logs.scrollHeight;
  }
  function showOverlay(newPhase,label){
    phase=newPhase;
    overlay.dataset.phase=newPhase;
    overlay.setAttribute('aria-label',label);
    skip.hidden=newPhase==='exit-screen';
    exit.textContent=newPhase==='exit-screen'?'閉じる':'即時終了';
    logs.replaceChildren();
    quote.textContent='';
    artBox.replaceChildren();
    kicker.textContent='';
    headline.textContent='';
    if(!overlay.open)overlay.showModal();
  }
  function cardFlip(src){
    const card=node('div','jack-card');
    const inner=node('div','jack-card-inner');
    inner.append(asset(config.front||src,'jack-card-front'),asset(config.back,'jack-card-back'));
    card.append(inner);
    artBox.append(card);
    if(!motion.matches)inner.animate([
      {transform:'rotateY(0deg) rotate(-5deg)'},
      {transform:'rotateY(180deg) rotate(2deg)'}
    ],{duration:590,easing:'cubic-bezier(.33,.03,.3,1)',fill:'forwards'});
    return card;
  }
  function startFromCard(button,src){
    if(phase!=='idle'||mode||document.querySelector('dialog[open]'))return;
    origin=button;
    result.hidden=true;
    runNumber++;
    clearTimers(timers);
    showOverlay('enter-flip','翡彩のカード');
    cardFlip(src);
    const first=config.heroSlides[0];
    if(first){
      openingImage=asset(first.src,'jack-hero-art',first.alt);
      openingImage.fetchPriority='high';
      openingImage.decode().catch(()=>{});
    }
    skip.focus();
    later(beginTakeover,motion.matches?60:600);
  }
  function beginTakeover(){
    if(!phase.startsWith('enter'))return;
    clearTimers(timers);
    unlock();
    overlay.dataset.phase=phase='enter-signal';
    overlay.setAttribute('aria-label','JOKER JACK');
    artBox.replaceChildren(asset(config.paw,'jack-alert-paw'),asset(config.mascot,'jack-alert-cat'));
    kicker.textContent='ADMIN / MIDORI';
    headline.textContent='SYSTEM ERROR';
    addLog('> UNKNOWN USER DETECTED');
    playTone('enter');
    const short=motion.matches;
    later(()=>{kicker.textContent='ADMIN / MIDORI → HIIRO';addLog('> ADMIN OVERRIDDEN');},short?130:520);
    later(()=>{
      overlay.dataset.phase=phase='enter-joker';
      headline.textContent='JOKER JACK!';
      kicker.textContent='NEW ADMIN：HIIRO';
      quote.textContent='翡彩「'+config.revealLine+'」';
      const finishReveal=()=>{
        if(phase==='enter-joker')enableMode();
      };
      const cue=say(config.voices.reveal,()=>{
        if(voice===cue)later(finishReveal,short?80:170);
      });
      cue?.addEventListener('ended',finishReveal,{once:true});
      // Keep moving if the clip is muted, fails to load, or stops mid-play.
      later(finishReveal,cue?2800:short?80:170);
    },short?260:1020);
  }

  function swapLabel(el,text){
    const orig=el.textContent,lang=el.getAttribute('lang');
    const displayTitle=el.getAttribute('data-title');
    restored.push(()=>{
      el.textContent=orig;
      if(lang===null)el.removeAttribute('lang');else el.setAttribute('lang',lang);
      if(displayTitle!==null)el.setAttribute('data-title',displayTitle);
    });
    el.textContent=text;
    el.lang=/[ぁ-龯]/u.test(text)?'ja':'en';
    if(displayTitle!==null)el.setAttribute('data-title',text);
  }
  function swapBrand(){
    for(const el of document.querySelectorAll('.site-brand .logo,.hero-wordmark')){
      const mark=[...el.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.data.includes('gluten'));
      if(!mark)continue;
      const original=mark.data;
      mark.data=original.replace('gluten',config.wordmark);
      restored.push(()=>{mark.data=original;});
      if(config.logoImage){
        const logo=asset(config.logoImage,'jack-custom-logo','hiirofree_');
        el.prepend(logo);
        el.classList.add('jack-logo-image');
        restored.push(()=>{logo.remove();el.classList.remove('jack-logo-image');});
      }
    }
  }
  function renderHero(){
    const copy=node('div','jack-hero-copy');
    const title=node('h1','jack-hero-title');
    const {src,alt,width,height}=config.heroTitle;
    const logo=asset(src,'jack-hero-title-logo',alt);
    logo.width=width;
    logo.height=height;
    logo.addEventListener('error',()=>{
      title.classList.remove('jack-hero-title');
      title.textContent=alt;
    },{once:true});
    title.append(logo);
    copy.append(node('p','jack-hero-kicker','WELCOME TO MY WEBSITE!'),
      title,
      node('p','jack-hero-message','「よう来たなぁ！ 美味いもん食うて、いっぱい遊んで、腹いっぱいになって帰りや〜！」'));
    const stamp=node('p','jack-hero-sticker','新・管理人');
    stamp.setAttribute('aria-hidden','true');
    const controls=node('div','jack-hero-controls');
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label','トップイラストの切り替え');
    let current=0;
    let rotating=!motion.matches;
    const shots=config.heroSlides.map(({src,alt},i)=>{
      const image=i===0&&openingImage?openingImage:asset(src,'jack-hero-art',alt);
      image.decoding='async';
      image.fetchPriority=i===0?'high':'low';
      return image;
    });
    openingImage=null;
    const counter=node('span','jack-hero-counter');
    counter.setAttribute('aria-hidden','true');
    const back=button('‹',()=>move(-1));
    back.setAttribute('aria-label','前のトップイラスト');
    const next=button('›',()=>move(1));
    next.setAttribute('aria-label','次のトップイラスト');
    const toggle=button('',()=>{
      rotating=!rotating;
      updateToggle();
      schedule();
    });
    function updateToggle(){
      toggle.textContent=rotating?'Ⅱ':'▶';
      toggle.setAttribute('aria-label',rotating?'イラストの自動切り替えを停止':'イラストの自動切り替えを再開');
    }
    function show(index){
      current=(index+shots.length)%shots.length;
      shots.forEach((image,i)=>{
        image.toggleAttribute('data-current',i===current);
        image.setAttribute('aria-hidden',String(i!==current));
      });
      counter.textContent=String(current+1).padStart(2,'0')+' / '+String(shots.length).padStart(2,'0');
    }
    function schedule(){
      clearTimeout(heroRotation);
      if(!rotating)return;
      heroRotation=setTimeout(()=>{
        if(phase!=='active')return;
        if(activeSection==='home'&&!document.hidden&&!document.querySelector('dialog[open]'))show(current+1);
        schedule();
      },5500);
    }
    function move(step){
      show(current+step);
      schedule();
    }
    updateToggle();
    show(0);
    controls.append(back,counter,next,toggle);
    copy.append(controls);
    hero.replaceChildren(...shots,copy,stamp);
    schedule();
  }
  function renderFoodRanking(){
    const archive=document.getElementById('worldArchive');
    const ranking=node('section','jack-food');
    ranking.setAttribute('aria-labelledby','jackFoodHeading');
    const header=node('header','jack-food-intro');
    const copy=node('div','jack-food-copy');
    const title=node('h3','','翡彩の好きな食べ物ランキング');
    title.id='jackFoodHeading';
    const kicker=node('p','jack-food-kicker','HIIRO’S FOOD RANKING / TOP 05');
    kicker.lang='en';
    copy.append(kicker,title,node('p','jack-food-lead','よう聞いときや！ わてが「もう一杯！」言うたもん、上から順に発表や。'));
    header.append(copy,asset(config.snacks,'jack-food-sticker'));
    const list=node('ol','jack-food-list');
    config.foodRanking.forEach(({name,tag,note},index)=>{
      const row=node('li','jack-food-row');
      const rank=node('span','jack-food-place','第'+(index+1)+'位');
      const info=node('div','jack-food-info');
      info.append(node('p','jack-food-tag',tag),node('h4','',name),node('p','jack-food-note',note));
      row.append(rank,info);
      list.append(row);
    });
    ranking.append(header,list);
    const savedHidden=archive.hidden;
    archive.hidden=true;
    archive.after(ranking);
    restored.push(()=>{ranking.remove();archive.hidden=savedHidden;});
  }

  function showMovieQuip(){
    if(phase!=='active')return;
    clearTimeout(movieQuipTimer);
    const previous=document.querySelector('.jack-movie-quip');
    previous?.remove();
    const lines=config.movieTakeover.quips;
    const index=previous?(Number(previous.dataset.line)+1)%lines.length:0;
    const bubble=node('div','jack-quip jack-movie-quip');
    bubble.dataset.line=index;
    bubble.dataset.side=index%2?'left':'right';
    bubble.setAttribute('role','status');
    root.append(bubble);
    bubble.append(node('span','jack-quip-name','翡彩'),node('p','','「'+lines[index]+'」'));
    movieQuipTimer=setTimeout(()=>bubble.remove(),4500);
  }

  function enableMode(){
    if(!phase.startsWith('enter'))return;
    clearTimers(timers);
    unlock();
    mode=true;
    phase='active';
    const previousTab=characterDetailTabs.findIndex(tab=>tab.getAttribute('aria-selected')==='true');
    originalActionPose=characterPoseToggle.getAttribute('aria-pressed')==='true';
    root.dataset.siteMode='joker';
    activateCharacterDetailTab(0,false);
    restored.push(()=>activateCharacterDetailTab(Math.max(previousTab,0),false));
    characterColorInputs='';
    if(characterSection.classList.contains('character-ui-inverted')){
      characterSection.classList.remove('character-ui-inverted');
      restored.push(()=>characterSection.classList.add('character-ui-inverted'));
    }
    root.style.setProperty('--jack-accent',config.palette);
    root.style.setProperty('--jack-cursor','url("'+new URL(config.cursor,document.baseURI).href+'")');
    root.style.setProperty('--jack-paw','url("'+new URL(config.paw,document.baseURI).href+'")');
    swapBrand();
    for(const [selector,text] of Object.entries(config.labels)){
      for(const el of document.querySelectorAll(selector))swapLabel(el,text);
    }
    renderHero();
    renderFoodRanking();
    movieInventory.setTakeover({...config.movieTakeover,onPlay:showMovieQuip});
    restored.push(()=>movieInventory.setTakeover());
    hero.hidden=false;
    admin.hidden=false;
    updateCharacterPose();
    updateCharacterIntro();
    audioArchive.setAccentOverride(config.palette);
    overlay.close();
    artBox.replaceChildren();
    navigate('#home');
    audioArchive.enableAnalysis();
    beginTemporaryBgm(config.theme);
    say(config.voices.enter);
    startClock();
    startEffects();
    admin.focus({preventScroll:true});
  }

  function startEffects(){
    effects=new AbortController();
    const {signal}=effects;
    let quipSide=Math.random()<.5?'left':'right';
    let lastQuip=-1;
    function scheduleQuip(delay=7800+Math.random()*3400){
      effectLater(()=>{
        if(!mode||signal.aborted)return;
        if(!document.querySelector('dialog[open]')&&!document.hidden){
          const count=config.quips.length;
          let index=Math.floor(Math.random()*(count-(lastQuip>=0?1:0)));
          if(lastQuip>=0&&index>=lastQuip)index++;
          lastQuip=index;
          const quip=node('div','jack-quip');
          quip.dataset.side=quipSide;
          quip.style.setProperty('--quip-y',(31+Math.floor(Math.random()*27))+'%');
          quip.append(node('span','jack-quip-name','翡彩'),node('p','','「'+config.quips[index]+'」'));
          layer.append(quip);
          quipSide=quipSide==='left'?'right':'left';
          effectLater(()=>quip.remove(),4500);
        }
        scheduleQuip();
      },delay);
    }
    const cat=node('div','jack-cat');
    cat.append(asset(config.mascot,'jack-cat-sprite'));
    layer.append(cat);
    document.addEventListener('pointerdown',event=>{
      if(event.button!==0||document.querySelector('dialog[open]')||motion.matches)return;
      if(layer.querySelectorAll('.jack-stamp').length>=8)return;
      const stamp=asset(config.paw,'jack-stamp');
      stamp.style.left=event.clientX+'px';
      stamp.style.top=event.clientY+'px';
      stamp.style.rotate=(Math.random()*46-23)+'deg';
      layer.append(stamp);
      effectLater(()=>stamp.remove(),520);
    },{signal,passive:true});
    scheduleQuip(6900);
  }

  function stopEffects(){
    clearTimeout(heroRotation);
    clearTimeout(movieQuipTimer);
    document.querySelector('.jack-movie-quip')?.remove();
    effects?.abort();
    effects=null;
    clearTimers(effectTimers);
    layer.replaceChildren();
  }
  function finishRecovery(){
    if(phase==='recovery')restoreImmediately(true,recoveryTimedOut,true);
  }
  function requestRecovery(timedOut=false){
    if(phase!=='active'||!mode)return;
    if(document.querySelector('dialog[open],#extraGate:not([hidden]),#extraWorld:not([hidden]),#extraBoot:not([hidden])')){
      if(timedOut)restoreImmediately(true,true,true);
      return;
    }
    recoveryTimedOut=timedOut;
    runNumber++;
    clearInterval(clockTimer);
    clearTimeout(limitTimer);
    clearTimers(timers);
    stopEffects();
    stopVoice();
    const playFinale=temporaryBgm && !bgm.paused && !bgm.ended && !bgm.error && !bgm.muted && audioArchive.volumeLevel()>0;
    showOverlay('recovery','管理人による復旧');
    kicker.textContent='ADMIN ACCESS：MIDORI';
    headline.textContent='FORCED RECOVERY…';
    addLog('> REMOVING UNAUTHORIZED CAT…');
    artBox.append(asset(config.mascot,'jack-alert-cat'));
    skip.focus();
    if(playFinale){
      if(bgm.currentTime<config.finaleStart)bgm.currentTime=config.finaleStart;
      // Only a stalled or failed stream should reach this deadline.
      const remaining=Number.isFinite(bgm.duration)?Math.max(0,bgm.duration-bgm.currentTime):10;
      later(finishRecovery,Math.max(1600,(remaining+2)*1000));
    }else{
      playTone('recovery');
      later(finishRecovery,motion.matches?380:770);
    }
  }
  bgm.addEventListener('error',finishRecovery);
  function showExitScreen(timedOut){
    showOverlay('exit-screen','ジョーカータイム終了');
    kicker.textContent=timedOut?'JOKER TIME 終了':'ADMIN ACCESS：MIDORI';
    headline.textContent='SYSTEM RESTORED';
    addLog('不正ユーザー（猫）の排除に成功しました。');
    const finish=()=>{
      if(phase==='exit-screen'&&voice===cue)restoreImmediately(false);
    };
    const cue=say(config.voices.exit,finish);
    if(cue)for(const event of ['ended','error'])cue.addEventListener(event,finish,{once:true});
    later(()=>restoreImmediately(false),cue?11500:1700);
    exit.focus();
  }
  function skipTransition(){
    if(phase.startsWith('enter'))enableMode();
    else if(mode)restoreImmediately(true);
  }
  function restoreImmediately(showMessage,timedOut=false,withExitScreen=false){
    const wasMode=mode;
    clearInterval(clockTimer);
    clearTimeout(limitTimer);
    deadline=0;
    runNumber++;
    clearTimers(timers);
    stopEffects();
    stopVoice();
    effectAudio?.pause();
    effectAudio=null;
    mode=false;
    openingImage=null;
    phase='idle';
    if(overlay.open)overlay.close();
    artBox.replaceChildren();
    if(wasMode){
      delete root.dataset.siteMode;
      for(const token of ['--jack-accent','--jack-cursor','--jack-paw'])root.style.removeProperty(token);
      for(const reset of restored.splice(0).reverse())reset();
      hero.hidden=true;
      hero.replaceChildren();
      admin.hidden=true;
      characterColorInputs='';
      characterPoseToggle.setAttribute('aria-pressed',String(originalActionPose));
      updateCharacterPose();
      updateCharacterIntro();
      audioArchive.setAccentOverride();
      endTemporaryBgm();
      navigate('#home');
      if(withExitScreen&&!document.querySelector('dialog[open],#extraGate:not([hidden]),#extraWorld:not([hidden]),#extraBoot:not([hidden])')){
        showExitScreen(timedOut);
      }else if(showMessage){
        result.textContent=timedOut?'JOKER TIME 終了 / SYSTEM RESTORED':'SYSTEM RESTORED / 不正ユーザー（猫）の排除に成功しました。';
        result.hidden=false;
        later(()=>{result.hidden=true;},4400);
      }
    }else origin?.focus({preventScroll:true});
    origin=null;
  }
  overlay.addEventListener('cancel',event=>{
    event.preventDefault();
    restoreImmediately(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!event.defaultPrevented&&mode&&!document.querySelector('dialog[open]')){
      event.preventDefault();
      restoreImmediately(false);
    }
  });
  window.jokerJack={matchesCard,open:startFromCard,profile:name=>mode?config.profiles[name]:undefined};
})();
