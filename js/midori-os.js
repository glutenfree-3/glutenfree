(() => {
  const data = midoriOsData;
  const id = 'midori-os';
  const achievementKey = 'glutenfree:achievement:' + id;
  const readStorage = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const writeStorage = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const trigger = document.getElementById('midoriTerminal');
  const dialog = document.getElementById('midoriOs');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 680px), (pointer: coarse)');
  const version = 'v4.18';
  const sound = {
    boot:[[262,392,523,659,784],.095,.23,.1,'triangle'],
    folder:[[460,640],.045,.12,.073,'square'],
    open:[[440,622,830],.045,.14,.08,'triangle'],
    error:[[233,175],.09,.15,.083,'square'],
    mail:[[784,990,784],.07,.15,.072,'triangle'],
    shutdown:[[784,523,392,262],.075,.17,.08,'triangle']
  };

  const paths = {
    cat:'M4 5h6l2 3h8v12H4z M9 12l2 2 2-2 2 2 2-2v5H9z',
    games:'M5 9h14l3 8-2 2-4-3H8l-4 3-2-2z M6 12h5m-2-2v5m7-3h2m1 2h1',
    private:'M6 11h12v10H6z M9 11V6h6v5m-3 5v2',
    music:'M10 17V6l10-2v11M10 17H5v4h5zm10-2h-5v4h5z M10 9l10-2',
    memo:'M6 3h8l4 4v14H6z M14 3v5h4M9 11h6m-6 3h6m-6 3h4',
    mail:'M3 6h18v13H3z M3 7l9 7 9-7',
    trash:'M7 8h10l-1 13H8z M5 7h14M10 4h4m-4 7v7m4-7v7',
    settings:'M9 3h6v3l3 2 2-1 2 5-2 1v3l-3 2v3H9v-3l-3-2-2 1-2-5 2-1V8l3-2zm1 7v4h4v-4z',
    audio:'M4 9h4l4-4v14l-4-4H4z M15 9l3 3-3 3m3-9 5 6-5 6'
  };
  const appNames = {cat:'CAT',games:'GAMES',private:'PRIVATE',music:'MUSIC',radio:'MIDORI FM',memo:'MEMO.txt',mail:'MAIL',trash:'TRASH',settings:'SETTINGS'};
  const icon = key => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    const path = document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d',paths[key]);
    svg.append(path);
    return svg;
  };

  const node = (tag, className='', text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const kitIcon = key => {
    const img=node('img','mos-kit-icon');
    img.src=data.artwork+(key==='radio'?'radio-custom.png':key+'.webp');
    img.alt='';
    img.draggable=false;
    img.decoding='async';
    if(key==='radio'){
      const frame=node('span','mos-radio-icon-window');
      frame.append(img);
      return frame;
    }
    return img;
  };
  const btn = (label, action, className='') => {
    const el=node('button',className,label);
    el.type='button';
    el.addEventListener('click',action);
    return el;
  };
  const statusNode = (className='') => {
    const el=node('p',className);
    el.setAttribute('role','status');
    return el;
  };
  let earnedAchievement = readStorage(achievementKey) === 'true';
  const readMail = new Set();
  const settings = new Map(data.settings.map(setting => [setting.id,setting.initial]));
  const windows = new Map();
  let timer, stage, winArea, taskList, startButton, menu, badge, audioButton, activeWin, voice, drag;
  let siteBgm, voiceWindow, radioAudio;
  let layer = 0;
  let osMuted = false;
  let trashItems = [...data.trash];

  function fx(name) {
    if (osMuted || bgm.muted || !bgm.volume || !sfxEnabled || !(window.AudioContext || window.webkitAudioContext)) return;
    const [notes, spacing, tail, peak, waveform] = sound[name];
    try {
      const context=AC();
      const play=()=>playMenuTones(context,notes,spacing,tail,peak*bgm.volume,0,waveform);
      if (context.state==='running') play();
      else context.resume().then(play).catch(()=>{});
    } catch {}
  }

  function speak(key, target) {
    if (target && Object.hasOwn(data.messages,key)) target.textContent = data.messages[key];
    const src = data.voices[key];
    if (!src || osMuted || bgm.muted || !bgm.volume || !sfxEnabled) return;
    radioAudio?.pause();
    voice?.pause();
    voice=new Audio(src);
    voiceWindow=target?.closest('.mos-window');
    voice.volume=Math.min(1,bgm.volume*3.5);
    voice.play().catch(()=>{});
  }

  function phase(name, title, ...content) {
    dialog.dataset.phase=name;
    dialog.setAttribute('aria-label',title);
    dialog.replaceChildren(...content);
  }

  function pauseSiteBgm() {
    siteBgm={
      track:currentTrack,
      time:bgm.currentTime,
      playing:movieAudioState?.resume ?? (!bgm.paused && !bgm.ended)
    };
    bgm.pause();
  }

  function restoreSiteBgm() {
    const saved=siteBgm;
    siteBgm=undefined;
    if(!saved)return;
    bgm.pause();
    if(currentTrack!==saved.track)loadTrack(saved.track);
    if(bgm.currentTime!==saved.time)bgm.currentTime=saved.time;
    if(saved.playing)playTrack();
  }

  function close(shutdown=false) {
    const wasDesktop=dialog.dataset.phase==='desktop';
    clearTimeout(timer);
    if (wasDesktop) fx('shutdown');
    voice?.pause();
    clearRadio();
    dialog.close();
    restoreSiteBgm();
    dialog.replaceChildren();
    delete dialog.dataset.phase;
    windows.clear();
    readMail.clear();
    settings.clear();
    for(const {id,initial} of data.settings)settings.set(id,initial);
    trashItems=[...data.trash];
    layer=0;
    activeWin=null;
    drag=null;
    if (!wasDesktop || !shutdown) {
      osMuted=false;
      trigger.focus({preventScroll:true});
      return;
    }
    if (location.hash !== '#home') location.hash='home';
    else route();
    speak('bye');
    osMuted=false;
  }

  function screen(title) {
    const panel=node('section','mos-console');
    const bar=node('header','mos-bar');
    bar.append(node('h2','',title),btn('×',()=>close(),'mos-exit'));
    bar.lastElementChild.setAttribute('aria-label','サイトに戻る');
    panel.append(bar);
    return panel;
  }

  function terminal() {
    const panel=screen('TERMINAL / LOCAL ACCESS');
    const body=node('div','mos-console-body');
    const form=node('form','mos-auth');
    const input=node('input');
    input.type='password';
    input.inputMode='none';
    input.id='midoriPasscode';
    input.autocomplete='off';
    input.maxLength=3;
    input.pattern='[0-9]{3}';
    input.required=true;
    const label=node('label','','ENTER PASSCODE');
    label.htmlFor=input.id;
    const error=statusNode('mos-status');
    const pad=node('div','mos-pad');
    const add = digit => { if(input.value.length<3)input.value+=digit; };
    for (const digit of '1234567890') pad.append(btn(digit,()=>add(digit)));
    const erase=btn('⌫',()=>{input.value=input.value.slice(0,-1);});
    erase.setAttribute('aria-label','一文字消す');
    pad.insertBefore(erase,pad.lastElementChild);
    const submit=node('button','mos-primary','↵');
    submit.type='submit';
    submit.setAttribute('aria-label','認証');
    pad.append(submit);
    form.append(label,input,pad);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(input.value!=='418'){
        fx('error');
        error.textContent='ACCESS DENIED\n'+data.messages.denied;
        input.value='';
        input.focus();
        return;
      }
      if(!earnedAchievement){
        earnedAchievement=true;
        writeStorage(achievementKey,'true');
        document.dispatchEvent(new CustomEvent('site:secret-unlocked',{detail:{id}}));
      }
      boot();
    });
    panel.addEventListener('keydown',event=>{
      if (event.target===input) return;
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        add(event.key);
        input.focus();
      } else if (event.key==='Backspace') {
        event.preventDefault();
        input.value=input.value.slice(0,-1);
      }
    });
    body.append(node('p','mos-kicker','/// CONNECTION ESTABLISHED'),form,error);
    panel.append(body);
    phase('terminal','ターミナル',panel);
    input.focus();
  }

  function boot() {
    let panel=screen('SYSTEM / HANDSHAKE');
    const body=node('div','mos-console-body mos-boot-log');
    const log=statusNode('mos-log');
    const lines=['ACCESS GRANTED','USER: MIDORI','SECURITY OVERRIDE','BOOTING MIDORI_OS '+version+'...'];
    let line=0;
    function showLogo(){
      if(!dialog.open)return;
      panel=screen('SYSTEM / BOOT');
      const splash=node('div','mos-boot-logo');
      splash.append(icon('cat'),node('p','mos-kicker','PERSONAL WORKSTATION / 03'),node('h1','','MIDORI_OS'),node('p','',version));
      const skip=btn('SKIP',desktop,'mos-skip');
      panel.append(splash,skip);
      phase('logo','MIDORI_OS 起動中',panel);
      skip.focus();
      fx('boot');
      timer=setTimeout(desktop,motion.matches?350:1650);
    }
    function step(){
      if(!dialog.open)return;
      if(line<lines.length){
        log.textContent += (line?'\n':'')+'> '+lines[line++];
        timer=setTimeout(step,510);
      }else{
        dialog.dataset.phase='glitch';
        timer=setTimeout(showLogo,360);
      }
    }
    if(motion.matches) {showLogo();return;}
    const skip=btn('SKIP',desktop,'mos-skip');
    body.append(log);
    panel.append(body,skip);
    phase('boot','認証ログ',panel);
    skip.focus();
    step();
  }

  function updateBadge() {
    const count=Math.max(0,data.mailCount-readMail.size);
    badge.textContent=String(count);
    badge.parentElement.setAttribute('aria-label','メール 未読 '+count+'件');
  }

  function closeMenu(returnFocus=false){
    menu.hidden=true;
    startButton.setAttribute('aria-expanded','false');
    if(returnFocus)startButton.focus();
  }

  function desktop() {
    clearTimeout(timer);
    stage=node('div','mos-desktop');
    stage.style.setProperty('--mos-wallpaper','url("'+new URL(data.wallpaper,document.baseURI).href+'")');
    const brand=node('div','mos-wallmark');
    brand.setAttribute('aria-hidden','true');
    const catArt=node('div','mos-wall-copy');
    catArt.append(node('span','','PRIVATE WORKSTATION'),node('strong','','DO NOT TOUCH.'),node('span','','// TERMINAL 03 · LOCAL ONLY'));
    brand.append(catArt);
    const rail=node('header','mos-desktop-rail');
    const mini=node('div','mos-brand');
    mini.append(icon('cat'),node('span','','MIDORI_OS'),node('span','mos-version',version));
    const exit=btn('EXIT ×',()=>close(true),'mos-logout');
    exit.prepend(kitIcon('exit'));
    exit.setAttribute('aria-label','OSを終了してサイトに戻る');
    rail.append(mini,exit);
    const desk=node('div','mos-shortcuts');
    desk.setAttribute('role','group');
    desk.setAttribute('aria-label','アプリケーション');
    for(const [key,name] of Object.entries(appNames)){
      const shortcut=btn('',()=>openApp(key),'mos-shortcut');
      shortcut.dataset.icon=key;
      shortcut.append(kitIcon(key),node('span','',name));
      desk.append(shortcut);
    }
    winArea=node('div','mos-window-area');
    const taskbar=node('footer','mos-taskbar');
    menu=node('div','mos-start-menu');
    menu.hidden=true;
    menu.id='midoriStartMenu';
    const appMenu=node('div','mos-app-menu');
    appMenu.hidden=true;
    appMenu.id='midoriApplications';
    const apps=btn('APPLICATIONS ▸',()=>{
      appMenu.hidden=!appMenu.hidden;
      apps.setAttribute('aria-expanded',String(!appMenu.hidden));
    });
    apps.setAttribute('aria-controls',appMenu.id);
    apps.setAttribute('aria-expanded','false');
    for(const [key,name] of Object.entries(appNames))appMenu.append(btn(name,()=>openApp(key)));
    menu.append(apps,appMenu,btn('SETTINGS',()=>openApp('settings')),btn('ABOUT MIDORI_OS',()=>openApp('about')),btn('SHUT DOWN',()=>close(true)));
    startButton=btn('▣ START',()=>{
      if(!menu.hidden){closeMenu();return;}
      menu.hidden=false;
      startButton.setAttribute('aria-expanded','true');
      fx('open');
    },'mos-start');
    startButton.setAttribute('aria-expanded','false');
    startButton.setAttribute('aria-controls',menu.id);
    taskList=node('div','mos-tasks');
    taskList.setAttribute('aria-label','起動中のアプリ');
    const tray=node('div','mos-tray');
    audioButton=btn('',()=>{
      osMuted=!osMuted;
      if(osMuted)voice?.pause();
      updateAudioButton();
      if(!osMuted)fx('open');
    },'mos-audio');
    audioButton.append(kitIcon('audio'));
    updateAudioButton();
    badge=node('span');
    const mail=btn('',()=>openApp('mail'),'mos-mail-tray');
    mail.append(kitIcon('mail'),badge);
    updateBadge();
    tray.append(audioButton,mail,node('time','','04:18'));
    taskbar.append(startButton,taskList,tray);
    stage.append(brand,rail,desk,winArea,menu,taskbar);
    phase('desktop','MIDORI_OS '+version,stage);
    speak('hello');
    exit.focus();
    stage.addEventListener('click',event=>{
      if(!menu.hidden && !menu.contains(event.target) && !startButton.contains(event.target))closeMenu();
    });
  }

  function updateAudioButton(){
    audioButton.setAttribute('aria-pressed',String(osMuted));
    audioButton.setAttribute('aria-label','OSの効果音をミュート');
  }

  const openApp=(key)=> {
    closeMenu();
    const existing=windows.get(key);
    if(existing){
      activate(existing,true);
      if(key==='mail')speak('mailOpen',existing.panel);
      return;
    }
    const title=appNames[key] || 'ABOUT MIDORI_OS';
    const panel=node('section','mos-window');
    panel.dataset.app=key;
    const bar=node('header','mos-bar');
    const label=node('h2','',title);
    label.id='mos-window-'+key;
    panel.setAttribute('aria-labelledby',label.id);
    panel.tabIndex=-1;
    const state={key,panel,x:0,y:0};
    const minimize=btn('−',()=>minimizeApp(state),'mos-exit');
    minimize.setAttribute('aria-label',title+'を最小化');
    const remove=btn('×',()=>removeApp(state),'mos-exit');
    remove.setAttribute('aria-label',title+'を閉じる');
    bar.append(label,minimize,remove);
    const body=node('div','mos-app-body');
    const task=btn(title,()=>{
      if(activeWin===state && !panel.hidden)minimizeApp(state);
      else activate(state,true);
    });
    state.task=task;
    panel.append(bar,body);
    winArea.append(panel);
    taskList.append(task);
    windows.set(key,state);
    const index=(windows.size-1)%6;
    place(state,24+index*32,22+index*28);
    panel.addEventListener('pointerdown',()=>activate(state));
    panel.addEventListener('focusin',()=>activate(state));
    enableDrag(state,bar);
    activate(state,true);
    renderApp(key,body);
    if(key==='radio')place(state,state.x,state.y);
    fx(key==='mail'?'mail':['cat','private','music','trash'].includes(key)?'folder':'open');
    if(key==='mail')speak('mailOpen',panel);
  };

  function activate(state, focus=false){
    state.panel.hidden=false;
    if(activeWin!==state){
      state.panel.style.zIndex=++layer;
      activeWin=state;
      for(const win of windows.values()){
        win.task.setAttribute('aria-pressed',String(win===state));
        win.panel.toggleAttribute('data-active',win===state);
      }
    }
    if(focus)state.panel.focus();
  }

  function focusFront(){
    const front=[...windows.values()].filter(win=>!win.panel.hidden)
      .sort((a,b)=>Number(b.panel.style.zIndex)-Number(a.panel.style.zIndex))[0];
    if(front)activate(front,true);
    else startButton.focus();
  }

  function minimizeApp(state){
    state.panel.hidden=true;
    state.task.setAttribute('aria-pressed','false');
    state.panel.removeAttribute('data-active');
    if(activeWin===state)activeWin=null;
    focusFront();
  }

  function removeApp(state){
    if(state.key==='radio')clearRadio();
    if(voiceWindow===state.panel)voice?.pause();
    if(activeWin===state)activeWin=null;
    windows.delete(state.key);
    state.panel.remove();
    state.task.remove();
    focusFront();
  }

  function place(state,x,y){
    const panel=state.panel;
    state.x=Math.max(0,Math.min(x,winArea.clientWidth-panel.offsetWidth));
    state.y=Math.max(0,Math.min(y,winArea.clientHeight-panel.offsetHeight));
    panel.style.setProperty('--mos-x',state.x+'px');
    panel.style.setProperty('--mos-y',state.y+'px');
  }

  function enableDrag(state,bar){
    bar.addEventListener('pointerdown',event=>{
      if(narrow.matches || event.button!==0 || event.target.closest('button'))return;
      drag={id:event.pointerId,x:event.clientX-state.x,y:event.clientY-state.y};
      bar.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    bar.addEventListener('pointermove',event=>{
      if(drag?.id===event.pointerId)place(state,event.clientX-drag.x,event.clientY-drag.y);
    });
    for(const event of ['lostpointercapture','pointercancel','pointerup'])bar.addEventListener(event,()=>{drag=null;});
  }

  function files(host, entries, choose){
    const list=node('ul','mos-files');
    for(const [index,entry] of entries.entries()){
      const li=node('li');
      const name=typeof entry==='string'?entry:entry.name;
      const file=btn(name,()=>choose(entry,index));
      file.setAttribute('aria-label',name);
      li.append(file);
      list.append(li);
    }
    host.append(list);
    return list;
  }

  function image(file){
    const art=node('img','mos-art');
    art.src=file.src;
    art.alt=file.alt||file.name;
    return art;
  }

  function clearRadio(){
    if(!radioAudio)return;
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    radioAudio.load();
    radioAudio=undefined;
  }

  function renderRadio(body){
    const cover=node('img','mos-radio-cover');
    cover.src=data.radio.artwork;
    cover.alt='ミドリFM ネオン放送局';
    cover.width=1200;
    cover.height=675;
    cover.decoding='async';

    const player=node('section','mos-radio-player');
    const meta=node('p','mos-radio-meta');
    const title=node('h3','mos-radio-title','放送回を選択');
    const status=statusNode('mos-radio-status');
    const audio=radioAudio=node('audio','mos-radio-audio');
    audio.controls=true;
    audio.preload='none';
    audio.hidden=true;
    audio.setAttribute('aria-label','ミドリFMの再生プレーヤー');
    audio.muted=bgm.muted;
    audio.volume=bgm.volume;
    audio.addEventListener('play',()=>{
      if(radioAudio!==audio)return;
      voice?.pause();
      bgm.pause();
    });
    audio.addEventListener('playing',()=>{status.textContent='';});
    audio.addEventListener('error',()=>{status.textContent='音源を読み込めませんでした。';});
    player.append(meta,title,audio,status);

    const answers=node('details','mos-radio-answers');
    const summary=node('summary','','みんなの回答を読む');
    const quotes=node('div','mos-radio-quotes');
    answers.append(summary,quotes);
    function updateAnswers({answers:entries=[],notes=[]}){
      answers.hidden=!entries.length&&!notes.length;
      answers.open=false;
      quotes.replaceChildren();
      for(const [speaker,text] of entries){
        const character=characters.find(character=>character.name===speaker);
        const card=node('div','mos-radio-quote');
        if(character?.color)card.style.setProperty('--mos-speaker',character.color);
        const quote=node('blockquote');
        quote.append(node('p','',text));
        card.append(node('h4','',character?.displayName||speaker),quote);
        quotes.append(card);
      }
      if(notes.length){
        const note=node('section','mos-radio-quote mos-radio-notes');
        note.append(node('h4','','余談'),...notes.map(text=>node('p','',text)));
        quotes.append(note);
      }
    }

    const list=node('ol','mos-radio-list');
    list.setAttribute('aria-label','放送回一覧');
    const pad=number=>String(number).padStart(2,'0');
    let selected;
    function select(episode,button,play=false){
      if(episode.locked)return;
      if(selected!==episode){
        list.querySelector('[aria-current]')?.removeAttribute('aria-current');
        button.setAttribute('aria-current','true');
        selected=episode;
        title.textContent=episode.title;
        updateAnswers(episode);
        meta.textContent='EP '+pad(episode.number)+' / '+pad(data.radio.episodes.length);
        audio.hidden=!episode.src;
        status.textContent=episode.src?'':'音源公開待ち';
        if(episode.src)audio.src=episode.src;
        else if(audio.hasAttribute('src')){
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
        }
      }
      if(play && episode.src)audio.play().catch(error=>{
        if(error.name!=='AbortError')status.textContent='再生できませんでした。プレーヤーからもう一度お試しください。';
      });
    }
    const entries=data.radio.episodes.map(episode=>{
      const item=node('li');
      const number=pad(episode.number);
      const button=btn('',()=>select(episode,button,true),'mos-radio-episode');
      button.disabled=episode.locked;
      button.setAttribute('aria-label','第'+episode.number+'回 '+(episode.locked?'未解放':episode.title));
      button.append(node('span','mos-radio-number',number));
      if(episode.locked)button.append(icon('private'),node('span','','LOCKED'));
      else button.append(node('span','',episode.src?'PLAY':'準備中'));
      item.append(button);
      list.append(item);
      return {episode,button};
    });
    body.append(cover,player,list,answers);
    const first=entries.find(entry=>!entry.episode.locked);
    if(first)select(first.episode,first.button);
  }

  function renderApp(key,body){
    const status=statusNode('mos-status');
    switch(key){
      case 'cat': {
        body.append(node('p','mos-kicker','CAT / '+data.catCount+' FILES INDEXED'));
        const list=node('div','mos-thumbs');
        for(const file of data.cats){
          const preview=btn('',()=>gfOpenArt(file.src));
          preview.append(image(file),node('span','',file.name));
          list.append(preview);
        }
        body.append(list,status);
        speak('cat',status);
        break;
      }
      case 'games': {
        const stats=node('dl','mos-stat-grid');
        stats.replaceChildren(...data.games.map(([name,value])=>{
          const pair=node('div');
          pair.append(node('dt','',name),node('dd','',value));
          return pair;
        }));
        const achievements=node('ul','mos-achievements');
        for(const name of data.achievements)achievements.append(node('li','',name));
        body.append(stats,node('h3','','ACHIEVEMENTS'),achievements,status);
        speak('games',status);
        break;
      }
      case 'private': {
        const step=confirmed=>{
          const warning=statusNode('mos-status');
          const next=btn(confirmed?'それでも開く':'開く',()=>{
            if(!confirmed){step(true);return;}
            const file=data.privateArt;
            const preview=btn('',()=>gfOpenArt(file.src));
            preview.append(image(file));
            preview.setAttribute('aria-label','イラストを拡大');
            body.replaceChildren(preview,node('p','mos-kicker',file.name),status);
            bgm.pause();
            speak('private3',status);
            preview.focus();
          },'mos-primary');
          body.replaceChildren(node('h3','','ACCESS RESTRICTED'),warning,
            next,btn('やめる',()=>removeApp(windows.get(key))));
          if(confirmed && voiceWindow===body.closest('.mos-window'))voice?.pause();
          speak(confirmed?'private2':'private1',warning);
          if(confirmed)next.focus();
        };
        step(false);
        break;
      }
      case 'music': {
        body.append(node('p','mos-kicker','LOCAL AUDIO / SHARED PLAYER'));
        files(body,data.music,file=>{
          if(temporaryBgm)return;
          const index=tracks.findIndex(track=>track.title===file.track);
          if(index<0){speak('demo',status);return;}
          if(movieAudioState)movieInventory.close();
          if(currentTrack!==index)loadTrack(index);
          if(bgm.paused)playTrack().then(sync);
          else bgm.pause();
          sync();
        });
        const sync=()=>{
          if(!body.isConnected)return;
          for(const [index,button] of [...body.querySelectorAll('.mos-files button')].entries()){
            const file=data.music[index];
            const playing=Boolean(file.track) && tracks[currentTrack]?.title===file.track && !bgm.paused;
            button.toggleAttribute('data-playing',playing);
            if(file.track)button.setAttribute('aria-pressed',String(playing));
          }
          status.textContent=bgm.paused?'PLAYBACK / PAUSED':'NOW PLAYING / '+tracks[currentTrack]?.title;
        };
        body.append(status);
        windows.get(key).sync=sync;
        sync();
        break;
      }
      case 'radio':
        renderRadio(body);
        break;
      case 'memo':
        body.append(node('p','mos-kicker','NOTEPAD / MEMO.txt'),node('pre','mos-document',data.memo));
        break;
      case 'mail': {
        const layout=node('div','mos-mail-layout');
        const list=node('div','mos-inbox');
        const unread=node('p','mos-kicker');
        const message=node('article','mos-mail-message');
        message.setAttribute('aria-label','メール本文');
        const updateCount=()=>{updateBadge();unread.textContent='INBOX / '+Math.max(0,data.mailCount-readMail.size)+' UNREAD';};
        updateCount();
        message.textContent='メールを選択してください。';
        for(const entry of data.mail){
          const sender=characters.find(character=>character.name===entry.from);
          const button=btn('',()=>{
            if(!readMail.has(entry.from)){
              readMail.add(entry.from);
              updateCount();
            }
            list.querySelector('[aria-current]')?.removeAttribute('aria-current');
            button.setAttribute('aria-current','true');
            button.classList.remove('mos-unread');
            message.style.setProperty('--mos-sender',sender?.color || '#86d00d');
            message.replaceChildren(node('p','mos-from',sender?.displayName||entry.from),
              node('h3','',entry.subject),node('pre','mos-document',entry.body));
            if(entry.attachment){
              const {name,src}=entry.attachment;
              const attachment=btn('添付 / '+name,()=>gfOpenArt(src));
              attachment.disabled=!src;
              if(!src)attachment.textContent+='（未登録）';
              message.append(attachment);
            }
          });
          button.classList.toggle('mos-unread',!readMail.has(entry.from));
          button.style.setProperty('--mos-sender',sender?.color || '#86d00d');
          button.append(node('span','mos-from',sender?.displayName||entry.from),node('span','',entry.subject));
          list.append(button);
        }
        layout.append(list,message);
        body.append(unread,layout);
        break;
      }
      case 'trash': {
        const render=()=>{
          body.replaceChildren(node('p','mos-kicker','RECYCLE BIN / '+trashItems.length+' FILES'));
          files(body,trashItems,name=>{
            if(name==='やる気.exe'){
              const restore=btn('やる気.exe を復元',()=>{
                fx('error');
                status.textContent='ERROR\n対象のファイルは既に存在しません。\n'+data.messages.trash;
              });
              controls.replaceChildren(restore);
              restore.focus();
            }else{
              controls.replaceChildren();
              status.textContent=name+' / 移動済み';
            }
          });
          const controls=node('div','mos-actions');
          const empty=btn('ゴミ箱を空にする',()=>{
            controls.replaceChildren(node('p','','ゴミ箱を空にしますか？'),
              btn('空にする',()=>{trashItems=[];render();status.textContent='RECYCLE BIN / EMPTY';}),
              btn('やめる',()=>{controls.replaceChildren();empty.focus();}));
            controls.querySelector('button').focus();
          });
          empty.disabled=!trashItems.length;
          body.append(empty,controls,status);
        };
        render();
        speak('trashOpen',status);
        break;
      }
      case 'settings':
        body.append(node('p','mos-kicker','SYSTEM PREFERENCES / SIMULATION'));
        for(const setting of data.settings){
          const toggle=btn('',()=>{
            const enabled=!settings.get(setting.id);
            if(enabled&&setting.error){
              fx('error');
              status.textContent='ERROR：'+setting.error;
              return;
            }
            settings.set(setting.id,enabled);
            update();
            if(setting.id==='mentor'&&!enabled){
              fx('mail');
              status.textContent='寿：「おや、ようやく私の連絡を確認していただけるのですね。」\n翠：「……戻せ。」';
            }else status.textContent='';
          },'mos-setting');
          const value=node('span','mos-toggle');
          toggle.setAttribute('aria-label',setting.name);
          toggle.append(node('span','',setting.name),value);
          function update(){
            const enabled=settings.get(setting.id);
            toggle.setAttribute('aria-pressed',String(enabled));
            value.textContent=enabled?'ON':'OFF';
          }
          update();
          body.append(toggle);
        }
        body.append(status);
        break;
      default:
        body.append(node('h3','','MIDORI_OS '+version),
          node('pre','mos-document','Owner: Amami Midori\nSystem Status: 正常（たぶん）\nMotivation: NOT FOUND'));
    }
  }

  document.addEventListener('site:temporary-bgm-restored',event=>{
    if(dialog.open){
      const {index,time,playing}=event.detail;
      siteBgm={track:index,time,playing};
    }
  });
  for(const event of ['play','pause','emptied','error'])bgm.addEventListener(event,()=>{
    if(event==='play' && !bgm.paused)radioAudio?.pause();
    const player=windows.get('music');
    if(player)player.sync?.();
  });

  bgm.addEventListener('volumechange',()=>{
    if(!radioAudio)return;
    radioAudio.muted=bgm.muted;
    radioAudio.volume=bgm.volume;
  });

  dialog.addEventListener('click',event=>event.stopPropagation());
  dialog.addEventListener('cancel',event=>{
    event.preventDefault();
    if(dialog.dataset.phase==='desktop' && !menu.hidden){closeMenu(true);return;}
    close();
  });
  window.addEventListener('resize',()=>{
    if(dialog.dataset.phase!=='desktop')return;
    for(const win of windows.values())if(!win.panel.hidden)place(win,win.x,win.y);
  });
  trigger.addEventListener('click',()=>{
    if(dialog.open)return;
    voice?.pause();
    dialog.showModal();
    pauseSiteBgm();
    terminal();
  });
})();
