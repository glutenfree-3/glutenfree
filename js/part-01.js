
const visuals = [
  {src:'images/visual-01.png?v=clean-rgb', name:'MORNING MODE', code:'01'},
  {src:'images/visual-02.png?v=clean-rgb', name:'TACTICAL SIDE', code:'02'},
  {src:'images/visual-03.png?v=clean-rgb', name:'DOUBLE STACK', code:'03'},
  {src:'images/visual-04.png?v=clean-rgb', name:'HOOD ERROR', code:'04'},
  {src:'images/visual-05.png?v=clean-rgb', name:'ARCADE MODE', code:'05'}
];
// Waveforms contain 64 normalized amplitude samples per track for the Sound Test display.
const tracks = [
  {src:'music/ghost-protocol.m4a', title:'GHOST PROTOCOL',
    waveform:[
      25, 24, 41, 34, 27, 45, 45, 48, 41, 39, 41, 40, 31, 38, 40, 42,
      37, 48, 49, 49, 49, 49, 42, 52, 55, 49, 42, 36, 41, 42, 44, 45,
      42, 45, 48, 55, 59, 60, 64, 63, 65, 66, 45, 45, 49, 51, 63, 62,
      62, 63, 51, 68, 75, 69, 78, 76, 71, 52, 69, 74, 66, 93, 98, 56
    ]
  },
  {src:'music/track-01.m4a', title:'403 Forbidden',
    waveform:[
      25, 36, 37, 39, 44, 42, 43, 45, 61, 55, 48, 57, 39, 61, 60, 50,
      38, 56, 64, 62, 64, 61, 58, 56, 57, 37, 66, 59, 61, 65, 55, 58,
      57, 57, 59, 70, 68, 65, 69, 64, 61, 63, 69, 50, 47, 49, 57, 67,
      75, 73, 74, 75, 79, 76, 77, 71, 81, 98, 68, 62, 82, 58, 59, 41
    ]
  },
  {src:'music/track-02.m4a', title:'404 Not Found',
    waveform:[
      20, 24, 27, 29, 47, 47, 46, 44, 28, 49, 49, 47, 36, 41, 42, 45,
      43, 34, 57, 53, 50, 52, 43, 49, 46, 41, 45, 55, 57, 52, 50, 41,
      33, 35, 31, 36, 55, 57, 42, 40, 47, 52, 51, 49, 50, 59, 61, 58,
      53, 53, 48, 49, 50, 57, 68, 68, 66, 54, 54, 69, 88, 50, 98, 45
    ]
  },
  {src:'music/track-03.m4a', title:'Double Stack Attack!',
    waveform:[
      24, 27, 29, 36, 37, 43, 49, 50, 47, 34, 45, 47, 45, 43, 41, 33,
      43, 50, 39, 59, 61, 58, 52, 58, 60, 65, 69, 58, 28, 46, 65, 63,
      76, 92, 84, 92, 89, 54, 60, 52, 43, 44, 51, 42, 45, 81, 63, 73,
      75, 36, 27, 28, 63, 88, 89, 92, 98, 69, 45, 73, 84, 86, 82, 76
    ]
  },
  {src:'music/track-04.m4a', title:"418 I'm teapot",
    waveform:[
      58, 39, 37, 52, 36, 35, 31, 48, 68, 63, 67, 62, 57, 45, 35, 48,
      42, 63, 71, 63, 69, 70, 46, 75, 79, 77, 69, 79, 69, 48, 42, 52,
      55, 58, 71, 59, 68, 62, 51, 36, 75, 78, 75, 82, 80, 83, 82, 48,
      55, 70, 40, 88, 89, 92, 95, 98, 75, 79, 94, 80, 83, 64, 86, 79
    ]
  },
  {src:'music/track-05.m4a', title:'WELCOME.exe',
    waveform:[
      32, 43, 31, 48, 27, 37, 23, 22, 34, 55, 58, 56, 59, 53, 52, 52,
      52, 51, 50, 48, 52, 40, 55, 58, 59, 64, 62, 54, 58, 64, 60, 64,
      55, 63, 59, 54, 63, 70, 64, 74, 75, 69, 63, 61, 50, 64, 58, 48,
      44, 31, 76, 68, 66, 72, 73, 83, 45, 76, 85, 65, 94, 98, 91, 80
    ]
  }
];
const stage = document.getElementById('stage');
visuals.forEach(v=>{
  const d=document.createElement('div');
  d.className='slide';
  d.innerHTML=`<img class="main" src="${v.src}" alt="${v.name}"><img class="blur" src="${v.src}" alt="">`;
  stage.appendChild(d);
});
const slides=[...document.querySelectorAll('.slide')];
const vcode=document.getElementById('vcode');
let visualIndex=Math.floor(Math.random()*visuals.length);
function showVisual(i){
  visualIndex=(i+visuals.length)%visuals.length;
  slides.forEach((s,idx)=>s.classList.toggle('active', idx===visualIndex));
  vcode.textContent=visuals[visualIndex].code;
}
showVisual(visualIndex);
setInterval(()=>showVisual(visualIndex+1),3000);

const bgm=document.getElementById('bgm');
const trackTitle=document.getElementById('trackTitle');
const musicBtn=document.getElementById('musicBtn');
const bgmHint=document.getElementById('bgmHint');
const musicArcade=document.getElementById('musicArcade');
const soundTestTitle=document.getElementById('soundTestTitle');
const soundTestPlay=document.getElementById('soundTestPlay');
const soundTestTracks=document.getElementById('soundTestTracks');
const soundTestWave=document.getElementById('soundTestWave');
const soundTestProgress=document.getElementById('soundTestProgress');
const soundTestElapsed=document.getElementById('soundTestElapsed');
const soundTestDuration=document.getElementById('soundTestDuration');
const soundTestButtons=tracks.map(({title},idx)=>{
  const row=document.createElement('li');
  const button=document.createElement('button');
  const label=document.createElement('span');
  const cue=document.createElement('span');
  button.type='button';
  label.textContent=title;
  cue.className='music-track-cue';
  cue.setAttribute('aria-hidden','true');
  button.append(label,cue);
  button.addEventListener('click',()=>{
    activated=true;
    cancelMediaFade();
    if(currentTrack!==idx)loadTrack(idx);
    playTrack();
  });
  row.append(button);
  soundTestTracks.append(row);
  return button;
});
soundTestPlay.addEventListener('click',()=>musicBtn.click());
const sfxToggle=document.getElementById('sfxToggle');
let sfxEnabled=true;
const characterVoice=new Audio();
characterVoice.preload='none';
characterVoice.volume=.65;
const lastTrackKey='glutenfree:last-bgm';
let currentTrack;
let activated=false;
let onMediaPage=false;
let resumeBgmOnLeave=false;
let stopBgmFade;
let bgmGain;
bgm.volume=.2;

function cancelMediaFade(){
  stopBgmFade?.();
  resumeBgmOnLeave=false;
}

function setMediaAudio(isMedia){
  if(onMediaPage===isMedia)return;
  onMediaPage=isMedia;
  if(!isMedia){
    const resume=resumeBgmOnLeave;
    cancelMediaFade();
    if(resume)playTrack();
    return;
  }

  bgmHint.hidden=true;
  if(bgm.paused || bgm.ended)return;
  resumeBgmOnLeave=true;
  // Web Audio also fades on browsers that leave audio.volume under system control.
  if(!bgmGain && actx?.state==='running'){
    try{
      const gain=actx.createGain();
      actx.createMediaElementSource(bgm).connect(gain).connect(actx.destination);
      bgmGain=gain.gain;
    }catch{}
  }
  const volume=bgm.volume;
  const setLevel=level=>{
    if(bgmGain)bgmGain.value=level;
    else bgm.volume=volume*level;
  };
  const start=performance.now();
  let frame=requestAnimationFrame(fade);
  stopBgmFade=()=>{
    cancelAnimationFrame(frame);
    setLevel(1);
    stopBgmFade=undefined;
  };
  function fade(now){
    const remaining=Math.max(0,1-(now-start)/650);
    if(remaining && !bgm.paused){
      setLevel(remaining);
      frame=requestAnimationFrame(fade);
    }else{
      bgm.pause();
      stopBgmFade();
    }
  }
}

function initialTrack(){
  try{
    const previousSource=sessionStorage.getItem(lastTrackKey);
    const previousIndex=tracks.findIndex(track=>track.src===previousSource);
    if(previousIndex>=0 && tracks.length>1)return randomOtherTrack(previousIndex);
  }catch{
    // Playback still works when browser storage is unavailable.
  }
  return 0;
}

function loadTrack(idx){
  currentTrack=idx;
  const track=tracks[idx];
  bgm.pause();
  bgm.src=track.src;
  bgm.load();
  trackTitle.textContent=track.title;
  trackTitle.title=track.title;
  soundTestTitle.textContent=track.title;
  soundTestWave.replaceChildren(...track.waveform.map(level=>{
    const bar=document.createElement('i');
    bar.style.setProperty('--level',level+'%');
    return bar;
  }));
  updateSoundTestProgress();
  soundTestButtons.forEach((button,index)=>{
    if(index===idx)button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  });
  try{sessionStorage.setItem(lastTrackKey,track.src);}catch{}
}

function randomOtherTrack(index){
  const offset=1+Math.floor(Math.random()*(tracks.length-1));
  return (index+offset)%tracks.length;
}

function chooseRandomNext(){
  if(onMediaPage && resumeBgmOnLeave)return;
  loadTrack(randomOtherTrack(currentTrack));
  playTrack();
}

async function playTrack(){
  try{
    await bgm.play();
    activated=true;
  }catch(error){
    if(error.name==='NotAllowedError' && bgm.paused)bgmHint.hidden=false;
    updatePlayer();
  }
}

function formatTrackTime(seconds){
  const whole=Math.floor(seconds);
  return Math.floor(whole/60)+':'+String(whole%60).padStart(2,'0');
}

function updateSoundTestProgress(){
  const hasDuration=Number.isFinite(bgm.duration) && bgm.duration>0;
  soundTestProgress.value=hasDuration?bgm.currentTime/bgm.duration:0;
  soundTestElapsed.textContent=formatTrackTime(bgm.currentTime);
  soundTestDuration.textContent=hasDuration?formatTrackTime(bgm.duration):'–:––';
  if(hasDuration)soundTestProgress.setAttribute('aria-valuetext',soundTestElapsed.textContent+' / '+soundTestDuration.textContent);
  else soundTestProgress.removeAttribute('aria-valuetext');
}

function updatePlayer(){
  const playing=!bgm.paused && !bgm.ended && !bgm.error;
  musicBtn.textContent=playing?'Ⅱ':'▶';
  musicBtn.setAttribute('aria-label',playing?'一時停止':'再生');
  musicBtn.dataset.playing=String(playing);
  soundTestPlay.setAttribute('aria-label',musicBtn.getAttribute('aria-label'));
  musicArcade.dataset.playing=String(playing);
  if(playing)bgmHint.hidden=true;
}

function unlock(event){
  const openingMedia=event.target.closest('.page-tabs a[href="#media"], .menu [data-name="MEDIA"]') ||
    (event.key==='Enter' && document.body.classList.contains('is-home') && event.target===document.body && menuBtns[menuIndex].dataset.name==='MEDIA');
  if(openingMedia){
    if(!bgm.paused && (window.AudioContext||window.webkitAudioContext)){
      const context=AC();
      if(context.state!=='running')context.resume().catch(()=>{});
    }
    return;
  }
  if(onMediaPage || activated || !bgm.paused || document.querySelector('dialog:modal') || event.target.closest('#musicBtn,#prevTrack,#nextTrack,#welcomeButton,#soundTestPlay,#soundTestTracks'))return;
  if(['extraGate','extraWorld','extraBoot'].some(id=>!document.getElementById(id).hidden))return;
  playTrack();
}

musicBtn.addEventListener('click',()=>{
  activated=true;
  cancelMediaFade();
  if(bgm.paused || bgm.ended)playTrack();
  else bgm.pause();
});
for(const [id,offset] of [['prevTrack',-1],['nextTrack',1]]){
  document.getElementById(id).addEventListener('click',()=>{
    activated=true;
    cancelMediaFade();
    loadTrack((currentTrack+offset+tracks.length)%tracks.length);
    playTrack();
    retroClick();
  });
}
sfxToggle.addEventListener('click',()=>{
  sfxEnabled=!sfxEnabled;
  sfxToggle.setAttribute('aria-pressed',String(sfxEnabled));
  if(sfxEnabled)retroClick();
});
for(const event of ['play','pause','ended','error','emptied'])bgm.addEventListener(event,updatePlayer);
for(const event of ['timeupdate','durationchange','emptied'])bgm.addEventListener(event,updateSoundTestProgress);
bgm.addEventListener('ended',chooseRandomNext);
document.addEventListener('pointerup',event=>{
  if(event.isPrimary && event.button===0)unlock(event);
});
document.addEventListener('click',unlock);
document.addEventListener('keydown',unlock);
loadTrack(initialTrack());

let actx;
function AC(){ actx ||= new (window.AudioContext||window.webkitAudioContext)(); return actx; }

function playMenuTones(context, frequencies, spacing, duration, peak, offset=0){
  if(!sfxEnabled || context.state!=='running')return;
  frequencies.forEach((frequency,index)=>{
    const start=context.currentTime+offset+index*spacing;
    const oscillator=context.createOscillator();
    const gain=context.createGain();
    oscillator.type='square';
    oscillator.frequency.setValueAtTime(frequency,start);
    gain.gain.setValueAtTime(.0001,start);
    gain.gain.exponentialRampToValueAtTime(peak,start+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start+duration+.01);
  });
}

function retroHover(){
  if(actx?.state!=='running')return;
  playMenuTones(actx,[680,900],.028,.1,.018);
}

function retroClick(){
  if(!sfxEnabled || !(window.AudioContext||window.webkitAudioContext))return;
  const context=AC();
  const play=()=>playMenuTones(context,[520,740,980],.04,.14,.027);
  if(context.state==='running')play();
  else context.resume().then(play).catch(()=>{});
}

const menuBtns=[...document.querySelectorAll('.menu button')];

menuBtns.forEach(b=>{const label=b.children[1];label.classList.add('pixel-label');label.replaceChildren(...Array.from(b.dataset.name,c=>{const x=document.createElement('span');x.textContent=c;return x;}));});
let menuIndex=0;
let hoverIndex=-1;
function setMenu(i, hover=false){
  const previousMenu=menuIndex;
  menuIndex=(i+menuBtns.length)%menuBtns.length;
  if(document.body.classList.contains("is-home") && menuIndex===0) menuIndex=i<0||i===0&&hover&&previousMenu===1?menuBtns.length-1:1;
  menuBtns.forEach((b,idx)=>b.classList.toggle('active', idx===menuIndex));
  const label=menuBtns[menuIndex].querySelector('.pixel-label');
  if(!confirming && hover && hoverIndex!==menuIndex && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    label.querySelectorAll('span').forEach((el,j)=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{transform:'translateY(0)',color:'#c8ff46'},{transform:'translateY(-5px)',color:'#fff'},{transform:'translateY(0)',color:'#c8ff46'}],{duration:210,delay:j*24,easing:'steps(3,end)'});});
  }
  if(hover && hoverIndex!==menuIndex){ hoverIndex=menuIndex; retroHover(); }
}
let confirming=false;
async function confirmMenu(idx){
  if(confirming)return;
  confirming=true;setMenu(idx);try{retroClick()}catch(e){}
  const btn=menuBtns[idx],label=btn.querySelector('.pixel-label');
  btn.classList.add('confirming');
  try{
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const letters=[...label.children];
      const animations=letters.map((el,j)=>{
        el.getAnimations().forEach(a=>a.cancel());
        const r=el.getBoundingClientRect();
        for(let k=0;k<5;k++){
          const dot=document.createElement('i');dot.className='pixel-spark';dot.style.left=(r.left+r.width/2)+'px';dot.style.top=(r.top+r.height/2)+'px';document.body.append(dot);
          const a=dot.animate([{transform:'translate(0,0)',opacity:0},{transform:'translate(0,0)',opacity:1,offset:.15},{transform:`translate(${(k-2)*10}px,${(k%2?1:-1)*(12+j%3*4)}px)`,opacity:0}],{duration:240,delay:j*12,easing:'steps(5,end)',fill:'backwards'});a.finished.catch(()=>{}).finally(()=>dot.remove());
        }
        return el.animate([{transform:'scale(1)',opacity:1},{transform:'translateY(3px) scale(.5,1.4)',opacity:1,offset:.22},{transform:'translateY(-7px) scale(.2)',opacity:0,offset:.48},{transform:'translateY(0) scale(1.2)',opacity:1,offset:.78},{transform:'scale(1)',opacity:1}],{duration:340,delay:j*12,easing:'steps(5,end)'}).finished.catch(()=>{});
      });
      await Promise.all(animations);
    }
    await sceneTransition(idx);
  }finally{btn.classList.remove('confirming');confirming=false;}
}
let transitioning=false;
const pageSweep=document.getElementById('pageSweep');
async function sceneTransition(idx){
  if(transitioning)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || !pageSweep?.animate){
    navigate(idx);
    window.scrollTo(0,0);
    return;
  }

  transitioning=true;
  pageSweep.hidden=false;
  const position=offset=>({transform:`translateX(${offset}vw) skewX(-15deg)`});
  let animation;
  try{
    animation=pageSweep.animate([position(-110),position(0)],{
      duration:130,easing:'cubic-bezier(.45,0,.7,1)',fill:'forwards'
    });
    await animation.finished.catch(()=>{});
    navigate(idx);
    window.scrollTo(0,0);
    animation.cancel();
    animation=pageSweep.animate([position(0),position(110)],{
      duration:170,easing:'cubic-bezier(.3,0,.55,1)'
    });
    await animation.finished.catch(()=>{});
  }finally{
    pageSweep.hidden=true;
    animation?.cancel();
    transitioning=false;
  }
}
const pageTabs=[...document.querySelectorAll('.page-tabs a')];
const siteBrand=document.querySelector('.brand-cluster');
const homeBrand=document.getElementById('homeBrand');
const pageBrand=document.getElementById('pageBrand');
const worldArchive=document.getElementById('worldArchive');
const moviesArcade=document.getElementById('moviesArcade');
const moviePlayers=moviesArcade.querySelectorAll('.movie-player');
const galleryArcade=document.getElementById('galleryArcade');
const galleryReel=galleryArcade.querySelector('.gallery-reel');
const galleryReducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const galleryArtwork=document.getElementById('galleryArtwork');
const galleryCaption=document.getElementById('galleryCaption');
const galleryChannels=document.getElementById('galleryChannels');
const galleryNeighbors=[
  [document.getElementById('galleryPrevious'),-1],
  [document.getElementById('galleryNext'),1]
];
let galleryIndex=0;
let galleryDrag;
let galleryCoastTimer;
let suppressGalleryClick=false;
const galleryVisuals=[];
const galleryButtons=[];

function appendGalleryArtwork(artwork){
  const {src,name,code}=artwork;
  const index=galleryVisuals.push(artwork)-1;
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label',name);
  const thumbnail=document.createElement('img');
  thumbnail.src=src;
  thumbnail.alt='';
  thumbnail.loading='lazy';
  const channel=document.createElement('span');
  channel.textContent='CH '+code;
  button.append(thumbnail,channel);
  button.addEventListener('click',()=>{
    clearTimeout(galleryCoastTimer);
    showGalleryArtwork(index);
    retroClick();
  });
  galleryChannels.append(button);
  galleryButtons.push(button);
  if(galleryArtwork.hasAttribute('src'))showGalleryArtwork(galleryIndex);
}

visuals.forEach(appendGalleryArtwork);

function showGalleryArtwork(index){
  const count=galleryVisuals.length;
  galleryIndex=((index%count)+count)%count;
  const {src,name,code}=galleryVisuals[galleryIndex];
  galleryArtwork.src=src;
  galleryArtwork.alt=name;
  galleryCaption.textContent='CH '+code+' / '+name;
  for(const [button,offset] of galleryNeighbors){
    button.querySelectorAll('.gallery-card img').forEach((image,depth)=>{
      const adjacent=galleryVisuals[(galleryIndex+offset*(2-depth)+count)%count];
      image.src=adjacent.src;
    });
  }
  galleryButtons.forEach((button,buttonIndex)=>{
    button.setAttribute('aria-pressed',String(buttonIndex===galleryIndex));
  });
}

for(const [button,offset] of galleryNeighbors){
  button.addEventListener('click',()=>{
    selectGalleryNeighbor(offset);
  });
}

function selectGalleryNeighbor(offset){
  clearTimeout(galleryCoastTimer);
  showGalleryArtwork(galleryIndex+offset);
  retroClick();
}

galleryArcade.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  selectGalleryNeighbor(event.key==='ArrowLeft'?-1:1);
});

galleryReel.addEventListener('pointerdown',event=>{
  if(!event.isPrimary || event.button!==0)return;
  clearTimeout(galleryCoastTimer);
  suppressGalleryClick=false;
  galleryDrag={
    id:event.pointerId,
    x:event.clientX,
    y:event.clientY,
    lastX:event.clientX,
    lastTime:event.timeStamp,
    velocity:0,
    startIndex:galleryIndex,
    stride:Math.max(68,Math.min(165,galleryReel.clientWidth*.2)),
    horizontal:false,
    steps:0
  };
});

function updateGalleryDrag(event){
  const drag=galleryDrag;
  const distance=drag.x-event.clientX;
  if(!drag.horizontal){
    const dy=Math.abs(event.clientY-drag.y);
    if(Math.max(Math.abs(distance),dy)<8)return;
    if(dy>=Math.abs(distance)){galleryDrag=undefined;return;}
    drag.horizontal=true;
    suppressGalleryClick=true;
    galleryReel.setPointerCapture(event.pointerId);
    galleryReel.classList.add('is-dragging');
  }
  if(event.clientX!==drag.lastX){
    drag.velocity=(drag.lastX-event.clientX)/Math.max(8,event.timeStamp-drag.lastTime);
    drag.lastX=event.clientX;
    drag.lastTime=event.timeStamp;
  }
  const steps=Math.sign(distance)*Math.floor(Math.abs(distance)/drag.stride+.5);
  if(steps!==drag.steps){
    drag.steps=steps;
    showGalleryArtwork(drag.startIndex+steps);
  }
  if(!galleryReducedMotion.matches){
    const residual=steps*drag.stride-distance;
    galleryReel.style.setProperty('--gallery-shift',Math.max(-26,Math.min(26,residual*.4))+'px');
  }
}

galleryReel.addEventListener('pointermove',event=>{
  if(event.pointerId===galleryDrag?.id)updateGalleryDrag(event);
});

function finishGalleryDrag(event){
  const drag=galleryDrag;
  if(!drag || event.pointerId!==drag.id)return;
  if(event.type==='pointerup' && drag.horizontal)updateGalleryDrag(event);
  galleryDrag=undefined;
  if(!drag.horizontal)return;
  galleryReel.classList.remove('is-dragging');
  galleryReel.style.removeProperty('--gallery-shift');
  if(event.type!=='pointerup')return;

  const distance=drag.x-event.clientX;
  const velocity=event.timeStamp-drag.lastTime<85?drag.velocity:0;
  const projected=distance+Math.max(-3*drag.stride,Math.min(3*drag.stride,velocity*115));
  const units=projected/drag.stride;
  const target=Math.sign(units)*Math.floor(Math.abs(units)+.5);
  let remaining=Math.min(3,Math.abs(target-drag.steps));
  const direction=Math.sign(target-drag.steps);
  if(!remaining)return;
  if(galleryReducedMotion.matches){
    showGalleryArtwork(galleryIndex+remaining*direction);
    return;
  }
  let delay=70;
  function coast(){
    showGalleryArtwork(galleryIndex+direction);
    if(--remaining>0){
      delay+=40;
      galleryCoastTimer=setTimeout(coast,delay);
    }
  }
  coast();
}

galleryReel.addEventListener('pointerup',finishGalleryDrag);
galleryReel.addEventListener('pointercancel',finishGalleryDrag);
galleryReel.addEventListener('lostpointercapture',event=>{
  if(event.target===galleryReel)finishGalleryDrag(event);
});
galleryReel.addEventListener('pointerleave',event=>{
  if(!galleryDrag?.horizontal)finishGalleryDrag(event);
});
galleryReel.addEventListener('click',event=>{
  if(!suppressGalleryClick || event.detail===0)return;
  suppressGalleryClick=false;
  event.stopImmediatePropagation();
  event.preventDefault();
},true);

document.getElementById('galleryEnlarge').addEventListener('click',()=>{
  gfOpenArt(galleryVisuals[galleryIndex].src);
});
function navigate(idx,writeHash=true){
 if(idx!==1)characterVoice.pause();
 resetWelcome();
 const page=menuBtns[idx].dataset.name.toLowerCase();
 const isMedia=page==='media';
 setMediaAudio(isMedia);
 musicArcade.hidden=!isMedia;
 moviesArcade.hidden=!isMedia;
 for(const player of moviePlayers){
   if(moviesArcade.hidden){
     if(player.hasAttribute('src'))player.removeAttribute('src');
   }else if(!player.hasAttribute('src'))player.src=player.dataset.src;
 }
 galleryArcade.hidden=page!=='gallery';
 if(galleryArcade.hidden)clearTimeout(galleryCoastTimer);
 if(!galleryArcade.hidden&&!galleryArtwork.hasAttribute('src'))showGalleryArtwork(galleryIndex);
 const panel=document.getElementById('pagePanel');panel.hidden=idx===0; panel.classList.toggle("charpage",idx===1);document.getElementById("character").hidden=idx!==1;
 panel.classList.toggle('media-page',isMedia || !galleryArcade.hidden);
 panel.classList.toggle('world-page',idx===2);
 worldArchive.hidden=idx!==2;
 document.body.classList.toggle("is-home",idx===0);
 const brand=idx===0?homeBrand:pageBrand;
 if(siteBrand.parentElement!==brand)brand.prepend(siteBrand);
 document.getElementById('pageTitle').textContent=menuBtns[idx].dataset.name;
 for(const link of pageTabs){
   if(link.hash.slice(1)===menuBtns[idx].dataset.name.toLowerCase())link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
 }
 document.title='glutenfree_ / '+menuBtns[idx].dataset.name;
 if(writeHash){const h='#'+menuBtns[idx].dataset.name.toLowerCase();if(location.hash!==h)location.hash=h;}
 setMenu(idx===0?1:idx);
}

function route(){
  const hash=location.hash.slice(1);
  const chapter=hash.startsWith('world-')?document.getElementById(hash):null;
  if(chapter?.matches('.world-chapter')){
    if(worldArchive.hidden)navigate(2,false);
    chapter.focus({preventScroll:true});
    chapter.scrollIntoView({block:'start'});
    return;
  }
  const removedWorldChapter=hash==='world-divinity' || hash==='world-their-days';
  if(removedWorldChapter)history.replaceState(history.state,'','#world');
  const legacyMedia=hash==='music' || hash==='movies';
  const page=removedWorldChapter?'world':legacyMedia?'media':hash;
  const index=menuBtns.findIndex(button=>button.dataset.name.toLowerCase()===page);
  navigate(Math.max(0,index),false);
  if(hash==='movies')moviesArcade.scrollIntoView({block:'start'});
  else{
    document.getElementById('pagePanel').scrollTop=0;
    window.scrollTo(0,0);
  }
}
const welcomeLights=document.getElementById('welcomeLights');
const welcomeTrack=tracks.findIndex(track=>track.title==='WELCOME.exe');
const welcomeOverlays=['extraGate','extraWorld','extraBoot'].map(id=>document.getElementById(id));
let welcomeKeys='';
let welcomeLastKey=0;
let welcomeTimer;

function resetWelcome(){
  welcomeKeys='';
  welcomeLights.hidden=true;
  clearTimeout(welcomeTimer);
}

function startWelcome(){
  if(welcomeTrack<0 || !document.body.classList.contains('is-home') ||
     transitioning || welcomeOverlays.some(overlay=>!overlay.hidden))return;
  resetWelcome();
  loadTrack(welcomeTrack);
  playTrack();
  welcomeLights.hidden=false;
  welcomeTimer=setTimeout(resetWelcome,8000);
}

document.getElementById('welcomeButton').addEventListener('click',startWelcome);

window.addEventListener('keydown',event=>{
  if(event.repeat || event.isComposing || event.ctrlKey || event.altKey || event.metaKey)return;
  if(!document.body.classList.contains('is-home') || transitioning ||
     welcomeOverlays.some(overlay=>!overlay.hidden) ||
     event.target.closest('input, textarea, select, [contenteditable], dialog')){
    welcomeKeys='';
    return;
  }
  if(event.key==='Escape'){
    resetWelcome();
    return;
  }
  if(event.key==='Shift')return;
  if(!/^[a-z]$/i.test(event.key)){
    welcomeKeys='';
    return;
  }
  const now=performance.now();
  if(now-welcomeLastKey>2500)welcomeKeys='';
  welcomeLastKey=now;
  welcomeKeys=(welcomeKeys+event.key.toLowerCase()).slice(-7);
  if(welcomeKeys==='welcome')startWelcome();
});

window.addEventListener('hashchange',route);
route();
if(!onMediaPage)playTrack();
for(const link of pageTabs){
  link.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')retroHover();});
  link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))retroHover();});
  link.addEventListener('click',event=>{
    if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const index=menuBtns.findIndex(button=>link.hash.slice(1)===button.dataset.name.toLowerCase());
    if(index<0)return;
    event.preventDefault();
    if(transitioning)return;
    retroClick();
    if(location.hash!==link.hash)sceneTransition(index);
  });
}
menuBtns.forEach((btn,idx)=>{
  btn.addEventListener('mouseenter',()=>setMenu(idx,true));btn.addEventListener('mouseleave',()=>{hoverIndex=-1;});
  btn.addEventListener('focus',()=>setMenu(idx,true));
  btn.addEventListener('click',()=>confirmMenu(idx));
});
window.addEventListener('keydown',e=>{
  if(e.target.matches('input')||document.querySelector('dialog:modal')||!document.body.classList.contains('is-home'))return;
  if(e.key==='ArrowDown'){ e.preventDefault(); setMenu(menuIndex+1,true); }
  if(e.key==='ArrowUp'){ e.preventDefault(); setMenu(menuIndex-1,true); }
  if(e.key==='ArrowRight'){ e.preventDefault(); showVisual(visualIndex+1); retroClick(); }
  if(e.key==='ArrowLeft'){ e.preventDefault(); showVisual(visualIndex-1); retroClick(); }
  if(e.key==='Enter' && !e.target.closest('button,input')){ e.preventDefault(); confirmMenu(menuIndex); }
});

const characterWheel=document.getElementById('characterWheel');
const characterLine=document.querySelector('.character-connector span');
const characterPoseToggle=document.getElementById('characterPoseToggle');
const characterPoseKey='glutenfree:action-pose';
const characterRoster=document.getElementById('roster');
const characters=[
  {name:'Midori',quote:'「手短に頼むわ。ゲームの途中なんで。」',displayName:'雨水 翠',roman:'USUI MIDORI',profileId:'midoriProfile',role:'異祓士・寿の第二弟子',weapon:'巨大なハンマー',color:'#c8ff46'},
  {name:'Dai',quote:'「おっ、俺か？ よろしくな！がんばるぞ～！」',displayName:'火縅 橙',roman:'HIODOSHI DAI',profileId:'daiProfile',role:'異祓士・寿の第一弟子',weapon:'巨大な黒鉄の剣',color:'#ff9a57'},
  {name:'Kotobuki',quote:'「おや、私をお選びになるとは。物好きですねぇ。」',displayName:'寿 与司郎',roman:'KOTOBUKI YOSHIRO',profileId:'kotobukiProfile',role:'異祓士',weapon:'二丁の拳銃',color:'#ffd365'},
  {name:'Sho',quote:'「やった～！うれし～♪見る目あるじゃん！」',displayName:'音花 菖',roman:'OTOHANA SHO',profileId:'shoProfile',role:'異祓士・寿の第三弟子',weapon:'ヌンチャク',color:'#c4a3ff'},
  {name:'Tsukumo',quote:'「せっかくだし、少し話していかないかい？」',displayName:'月雲',roman:'TSUKUMO',profileId:'tsukumoProfile',role:'雨を司る神',weapon:'蛇腹剣',color:'#b7dfff'},
  {name:'Hiiro',quote:'「わてが君のヒーローになるで〜！」',displayName:'翡彩',roman:'HIIRO',profileId:'hiiroProfile',role:'化け猫',color:'#60ead5'},
  {name:'Gaku',quote:'「なんちゃあ心配いらん。わしに任せちょけ！」',displayName:'赫空',roman:'GAKU',profileId:'gakuProfile',role:'火を司る神',color:'#ff747c'}
];
const characterScreen=document.getElementById('character');
const characterDetailTabs=[...characterScreen.querySelectorAll('[role="tab"]')];
const characterDetailPanels=characterDetailTabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));

function activateCharacterDetailTab(index){
  characterDetailTabs.forEach((tab,tabIndex)=>{
    const active=index===tabIndex;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
    characterDetailPanels[tabIndex].hidden=!active;
  });
  retroClick();
}

characterDetailTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateCharacterDetailTab(index));
  tab.addEventListener('keydown',event=>{
    const count=characterDetailTabs.length;
    const destinations={ArrowLeft:(index+count-1)%count,ArrowRight:(index+1)%count,Home:0,End:count-1};
    if(!Object.hasOwn(destinations,event.key))return;
    event.preventDefault();
    event.stopPropagation();
    const destination=destinations[event.key];
    activateCharacterDetailTab(destination);
    characterDetailTabs[destination].focus();
  });
});
const reducedCharacterMotion=matchMedia('(prefers-reduced-motion: reduce)');
let characterSelected=0;
let wheelTurn=0;
let wheelFrame;
let characterDrag;
let suppressCharacterClickUntil=0;

const characterHoldVoices={
  Midori:{
    version:'?v=louder',
    clips:['ima-nara-mada','nanimo-iwanee-to','itsumade-tsumanderu','tanoshii-ka','tsundere']
  },
  Dai:{
    clips:['okaeshi-ni','ore-no-hoppe','amaetai-no-ka','sonna-ni-hippattemo','sorosoro-hanashite']
  },
  Kotobuki:{
    clips:['komarimashita','zuibun-to-daitan','mada-mada','nanika-tashikametai','toshiyori-no-hoho']
  },
  Sho:{
    clips:['sawarisugi','kondo-wa-boku-ga','osawari-shuryo','nobichau','mochimochi']
  },
  Tsukumo:{
    clips:['wakaranakute','gishiki-na-no','omoshiroi-ko','ningen-wa','midori-ni-mo']
  },
  Hiiro:{
    clips:['nanbo-tsumandemo','okyaku-han','mochi-to-chau','fuku-ga-nigeru','muninini']
  },
  Gaku:{
    clips:['itai-itai','ki-ni-itta','ee-dokyo','yakedo-shitemo','mezurashii-ka']
  }
};

// Visible vertical bounds within the 1216px standing-art canvases.
const standingArtBounds={
  Midori:[74,1191],
  Dai:[75,1207],
  Kotobuki:[61,1215],
  Sho:[85,1196],
  Tsukumo:[62,1215]
};

const characterSlots=characters.map(({name},index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.className='character-slot';
  const image=document.createElement('img');
  const assetName=name.toLowerCase();
  const standingSrc='images/characters/'+assetName+'.png?v=standing-art';
  image.src=standingSrc;
  const bounds=standingArtBounds[name];
  if(bounds){
    const [top,bottom]=bounds;
    const scale=1215/(bottom-top);
    image.style.setProperty('--standing-scale',scale);
    image.style.setProperty('--standing-offset',((1216-bottom)*scale/1216*100)+'%');
  }
  image.loading='lazy';
  image.alt='';
  image.draggable=false;
  image.addEventListener('error',()=>{image.hidden=true;button.classList.add('missing-art');});
  image.addEventListener('load',()=>{image.hidden=false;button.classList.remove('missing-art');});
  button.setAttribute('aria-label',name);
  button.toggleAttribute('data-hold-voice',Boolean(characterHoldVoices[name]));
  button.append(image);
  button.addEventListener('pointerenter',retroHover);
  button.addEventListener('click',()=>{
    if(performance.now()<suppressCharacterClickUntil)return;
    selectCharacter(index-characterSelected);
    retroClick();
  });
  characterRoster.append(button);
  return {button,image,standingSrc,assetName};
});

function updateCharacterPose(){
  const actionEnabled=characterPoseToggle.getAttribute('aria-pressed')==='true';
  const isSecondPalette=characterScreen.closest('#pagePanel').classList.contains('character-ui-inverted');
  characterSlots.forEach(({button,image,standingSrc,assetName})=>{
    let source=standingSrc;
    if(isSecondPalette){
      const pose=actionEnabled?'action':'standing';
      source='images/characters/2p/'+pose+'/'+assetName+'.webp';
    }else if(actionEnabled){
      source='images/characters/action/'+assetName+'.webp';
    }
    if(image.getAttribute('src')!==source)image.src=source;
    button.classList.toggle('action-pose',actionEnabled);
  });
}

characterPoseToggle.addEventListener('click',()=>{
  const enabled=characterPoseToggle.getAttribute('aria-pressed')!=='true';
  characterPoseToggle.setAttribute('aria-pressed',String(enabled));
  try{localStorage.setItem(characterPoseKey,String(enabled));}catch{}
  updateCharacterPose();
  retroClick();
});

function drawCharacterWheel(turn){
  characterSlots.forEach(({button},index)=>{
    const angle=(index-turn)*2*Math.PI/characterSlots.length;
    const depth=(Math.cos(angle)+1)/2;
    button.style.setProperty('--orbit-x',String(Math.sin(angle)*22));
    button.style.setProperty('--orbit-y',String(-17+depth*34));
    button.style.setProperty('--orbit-scale',.56+.9*Math.pow(depth,1.7));
    button.style.zIndex=String(Math.round(depth*100));
  });
}

function selectCharacter(offset){
  const count=characters.length;
  const destination=(characterSelected+offset+count)%count;
  if(destination===characterSelected)return;
  const clockwise=(destination-characterSelected+count)%count;
  const distance=clockwise>count/2?clockwise-count:clockwise;
  const anchor=characterSelected+Math.round((wheelTurn-characterSelected)/count)*count;
  const target=anchor+distance;
  characterSelected=destination;
  clearTimeout(characterDrag?.voiceTimer);
  characterVoice.pause();
  updateCharacterTheme();
  if(!reducedCharacterMotion.matches && characterLine.getClientRects().length){
    characterLine.getAnimations().forEach(animation=>animation.cancel());
    characterLine.animate([
      {opacity:1,boxShadow:'0 0 8px currentColor'},
      {opacity:.38,boxShadow:'0 0 0 transparent'}
    ],{duration:260,easing:'ease-out'});
  }
  updateCharacterIntro();
  characterSlots.forEach(({button},index)=>{
    if(index===destination)button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  });
  settleCharacterWheel(target);
}

document.getElementById('characterQuote').addEventListener('click',playCharacterVoice);

function playCharacterVoice(){
  const name=characters[characterSelected].name.toLowerCase();
  playCharacterClip('audio/characters/'+name+'.mp3'+(name==='midori'?'?v=2':'')).catch(()=>{});
}

function playCharacterClip(source){
  characterVoice.pause();
  characterVoice.src=source;
  return characterVoice.play();
}

function settleCharacterWheel(target){
  cancelAnimationFrame(wheelFrame);
  const from=wheelTurn;
  if(reducedCharacterMotion.matches || from===target){
    wheelTurn=target;
    drawCharacterWheel(wheelTurn);
    return;
  }
  const start=performance.now();
  const tick=now=>{
    const progress=Math.min(1,(now-start)/380);
    wheelTurn=from+(target-from)*(1-Math.pow(1-progress,3));
    drawCharacterWheel(wheelTurn);
    if(progress<1)wheelFrame=requestAnimationFrame(tick);
  };
  wheelFrame=requestAnimationFrame(tick);
}

function updateCharacterIntro(){
  const {name,displayName,roman,profileId,role,weapon,quote}=characters[characterSelected];
  document.getElementById('characterIntroName').textContent=name;
  const nameLabel=document.getElementById('characterIntroDisplayName');
  nameLabel.textContent=displayName??'';
  nameLabel.hidden=!displayName;
  const current=String(characterSelected+1).padStart(2,'0');
  const total=String(characters.length).padStart(2,'0');
  document.getElementById('characterRosterPosition').textContent=current+' / '+total;
  const romanLabel=document.getElementById('characterIntroRoman');
  romanLabel.textContent=roman??'';
  romanLabel.hidden=!roman;
  document.getElementById('characterQuote').textContent=quote;
  document.getElementById('characterRole').textContent=role;
  document.getElementById('characterWeaponName').textContent=weapon??'未設定';
  const text=document.getElementById('characterIntroText');
  const profile=document.getElementById(profileId);
  const scan=document.createElement('span');
  scan.className='character-profile-scan';
  scan.setAttribute('aria-hidden','true');
  text.replaceChildren(profile.content.cloneNode(true),scan);
  text.scrollTop=0;
}

let characterColorInputs='';
let lastCharacterColorInput=0;

function recordCharacterDirection(direction){
  const now=performance.now();
  if(now-lastCharacterColorInput>1600)characterColorInputs='';
  lastCharacterColorInput=now;
  characterColorInputs=(characterColorInputs+direction).slice(-4);
  if(characterColorInputs==='RRLR'){
    characterScreen.closest('#pagePanel').classList.toggle('character-ui-inverted');
    updateCharacterPose();
    characterColorInputs='';
  }
}

window.addEventListener('hashchange',()=>{characterColorInputs='';});

function stepCharacter(offset){
  selectCharacter(offset);
  retroClick();
}

function updateCharacterTheme(){
  const {color}=characters[characterSelected];
  characterScreen.style.setProperty('--character-accent',color);
}

characterSlots[0].button.setAttribute('aria-current','true');
try{
  if(localStorage.getItem(characterPoseKey)==='true')characterPoseToggle.setAttribute('aria-pressed','true');
}catch{}
updateCharacterPose();
updateCharacterTheme();
drawCharacterWheel(0);
updateCharacterIntro();
window.addEventListener('keydown',event=>{
  if(characterScreen.hidden ||
     document.querySelector('dialog:modal') || welcomeOverlays.some(overlay=>!overlay.hidden) ||
     event.altKey || event.ctrlKey || event.metaKey ||
     !['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  const left=event.key==='ArrowLeft';
  if(!event.repeat)recordCharacterDirection(left?'L':'R');
  stepCharacter(left?-1:1);
  if(event.target.closest?.('.character-slot')){
    characterSlots[characterSelected].button.focus({preventScroll:true});
  }
});
characterWheel.addEventListener('pointerdown',event=>{
  if(!event.isPrimary || event.button!==0 || event.target===characterPoseToggle)return;
  const {pointerId,pointerType,clientX,clientY}=event;
  clearTimeout(characterDrag?.voiceTimer);
  const drag={pointerId,pointerType,clientX,clientY,horizontal:false};
  characterDrag=drag;
  const {name}=characters[characterSelected];
  if(characterHoldVoices[name] &&
     event.target.closest('.character-slot')===characterSlots[characterSelected].button){
    drag.voiceCharacter=name;
    drag.voiceTimer=setTimeout(()=>playHoldVoice(drag),3000);
  }
});

function playHoldVoice(drag){
  if(characterDrag!==drag || characterScreen.hidden || document.hidden ||
     document.querySelector('dialog:modal') || characters[characterSelected].name!==drag.voiceCharacter)return;
  const {clips,version=''}=characterHoldVoices[drag.voiceCharacter];
  const clip=clips[Math.floor(Math.random()*clips.length)];
  drag.voiceSrc='audio/characters/'+drag.voiceCharacter.toLowerCase()+'-hold/'+clip+'.mp3'+version;
  playCharacterClip(drag.voiceSrc).catch(error=>{
    drag.retryVoice=error.name==='NotAllowedError';
  });
}

characterWheel.addEventListener('contextmenu',event=>{
  if(characterDrag?.pointerType==='touch' && characterDrag.voiceTimer!==undefined)event.preventDefault();
});

window.addEventListener('hashchange',()=>clearTimeout(characterDrag?.voiceTimer));
window.addEventListener('blur',()=>clearTimeout(characterDrag?.voiceTimer));

characterWheel.addEventListener('pointermove',event=>{
  if(!characterDrag || event.pointerId!==characterDrag.pointerId)return;
  const dx=event.clientX-characterDrag.clientX;
  const dy=event.clientY-characterDrag.clientY;
  if(!characterDrag.horizontal){
    if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
    if(Math.abs(dy)>=Math.abs(dx)){
      clearTimeout(characterDrag.voiceTimer);
      characterDrag=undefined;
      return;
    }
    characterDrag.horizontal=true;
    characterDrag.from=wheelTurn;
    characterDrag.stride=Math.max(80,Math.min(165,characterWheel.clientWidth*.23));
    characterWheel.setPointerCapture(event.pointerId);
    characterWheel.classList.add('is-dragging');
    cancelAnimationFrame(wheelFrame);
  }
  if(reducedCharacterMotion.matches)return;
  const offset=Math.max(-.9,Math.min(.9,-dx/characterDrag.stride));
  wheelTurn=characterDrag.from+offset;
  drawCharacterWheel(wheelTurn);
});

function finishCharacterDrag(event){
  if(!characterDrag || event.pointerId!==characterDrag.pointerId)return;
  const drag=characterDrag;
  characterDrag=undefined;
  clearTimeout(drag.voiceTimer);
  if(drag.voiceSrc){
    suppressCharacterClickUntil=performance.now()+450;
    if(event.type==='pointerup' && drag.retryVoice && !characterScreen.hidden &&
       characters[characterSelected].name===drag.voiceCharacter){
      playCharacterClip(drag.voiceSrc).catch(()=>{});
    }
  }
  if(!drag.horizontal)return;
  characterWheel.classList.remove('is-dragging');
  suppressCharacterClickUntil=performance.now()+450;
  const dx=event.clientX-drag.clientX;
  if(event.type==='pointerup' && !drag.voiceSrc && Math.abs(dx)>=drag.stride*.4){
    recordCharacterDirection(dx>0?'R':'L');
    stepCharacter(dx>0?-1:1);
    return;
  }
  const count=characters.length;
  settleCharacterWheel(characterSelected+Math.round((wheelTurn-characterSelected)/count)*count);
}

characterWheel.addEventListener('pointerup',finishCharacterDrag);
characterWheel.addEventListener('pointercancel',finishCharacterDrag);
characterWheel.addEventListener('lostpointercapture',event=>{
  if(event.target===characterWheel)finishCharacterDrag(event);
});
characterWheel.addEventListener('pointerleave',event=>{
  if(characterDrag && !characterDrag.horizontal)finishCharacterDrag(event);
});

(()=>{const $=id=>document.getElementById(id),logo=document.querySelector('.logo');let taps=0,last=0,busy=false;let saved=null;const seaAudio=new Audio('music/track-06.mp3');seaAudio.loop=true;seaAudio.preload='auto';seaAudio.volume=.25;function stopSea(){seaAudio.pause();seaAudio.currentTime=0}function seaSound(){seaAudio.volume=bgm.volume;seaAudio.play().catch(()=>{});}function openGate(){if(!saved){saved={playing:!bgm.paused};bgm.pause()}$('extraBoot').hidden=true;$('extraWorld').hidden=true;$('extraGate').hidden=false;stopSea();}function closeExtra(){$('extraGate').hidden=true;$('extraWorld').hidden=true;$('extraBoot').hidden=true;stopSea();if(saved?.playing)playTrack();saved=null}async function unlock(){if(busy)return;busy=true;$('extraBoot').hidden=false;$('bootText').textContent='';for(const line of ['> SYSTEM SCANNING...','> UNKNOWN DATA FOUND.','> MOUNTING SECRET WORLD...','> ACCESS GRANTED.']){const p=document.createElement('div');p.textContent=line;$('bootText').append(p);try{retroClick()}catch(e){};await new Promise(r=>setTimeout(r,350))}openGate();busy=false}logo.tabIndex=0;logo.setAttribute('role','button');function tap(){if(welcomeOverlays.some(overlay=>!overlay.hidden))return;if(Date.now()-last>1600)taps=0;last=Date.now();if(++taps===5){taps=0;unlock()}}logo.addEventListener('click',tap);logo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();tap()}});$('extraReturn').onclick=closeExtra;let diving=false;function diveSound(){if(!sfxEnabled)return;try{const c=new (window.AudioContext||window.webkitAudioContext)();c.resume().catch(()=>{});const t=c.currentTime;const master=c.createGain();master.gain.value=.55;master.connect(c.destination);const len=Math.floor(c.sampleRate*2.5),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let z=0;for(let i=0;i<len;i++){z=.96*z+.04*(Math.random()*2-1);d[i]=z*3}const n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();n.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(1300,t);f.frequency.exponentialRampToValueAtTime(180,t+2.3);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.33,t+.22);g.gain.exponentialRampToValueAtTime(.001,t+2.45);n.connect(f).connect(g).connect(master);n.start(t);for(let i=0;i<24;i++){const a=t+.06+i*.087+Math.random()*.045,o=c.createOscillator(),v=c.createGain(),freq=140+Math.random()*490;o.type='sine';o.frequency.setValueAtTime(freq,a);o.frequency.exponentialRampToValueAtTime(freq*(1.5+Math.random()),a+.14);v.gain.setValueAtTime(.001,a);v.gain.exponentialRampToValueAtTime(.10+Math.random()*.10,a+.026);v.gain.exponentialRampToValueAtTime(.001,a+.19);o.connect(v).connect(master);o.start(a);o.stop(a+.20)}setTimeout(()=>c.close().catch(()=>{}),2800)}catch(e){}}$('enterSea').onclick=async()=>{if(diving)return;diving=true;$('enterSea').disabled=true;seaAudio.volume=0;seaAudio.play().catch(()=>{});const fx=$('diveFX');diveSound();try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){fx.querySelectorAll('i').forEach(x=>x.remove());for(let j=0;j<42;j++){const b=document.createElement('i'),r=7+Math.random()*38;b.style.cssText=`left:${Math.random()*100}%;width:${r}px;height:${r}px;--life:${1.2+Math.random()*1.4}s;--delay:${Math.random()*.85}s;--drift:${(Math.random()-.5)*150}px`;fx.append(b)}fx.hidden=false;await fx.animate([{opacity:0},{opacity:1}],{duration:420,fill:'forwards'}).finished;await new Promise(r=>setTimeout(r,1500));}$('extraGate').hidden=true;$('extraWorld').hidden=false;seaAudio.currentTime=0;seaSound();if(!fx.hidden)await fx.animate([{opacity:1},{opacity:0}],{duration:650,fill:'forwards'}).finished;}finally{fx.hidden=true;fx.getAnimations().forEach(a=>a.cancel());$('enterSea').disabled=false;diving=false}};$('seaBack').onclick=openGate;$('seaTalk').onclick=()=>{$('seaLine').textContent=['遠くから、微かな旋律が聞こえる。','光の粒が、静かに漂っている。','ここにはまだ、知らない物語がある。'][Math.floor(Math.random()*3)]};window.addEventListener('keydown',e=>{if(e.key==='Escape'&&saved&&!diving)closeExtra()});window.addEventListener('keydown',e=>{if(saved||busy){if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(e.key)&&e.target===document.body){e.stopImmediatePropagation();e.preventDefault()}}},true);})();
