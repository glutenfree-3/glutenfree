const gfArtViewer = document.getElementById('gfViewer');
const gfArtImage = gfArtViewer.querySelector('img');
const gfArtNavigation = document.getElementById('gfArtNavigation');
const gfArtCount = document.getElementById('gfArtCount');
const gfArtMotion = matchMedia('(prefers-reduced-motion: reduce)');
let gfArtSequence;
let gfArtPointer;
let gfArtBackdropPress;
let gfArtTransition;
let gfArtWheel = {time: 0, distance: 0, moved: false};

function gfOpenArt(src) {
  gfArtSequence = undefined;
  gfArtViewer.removeAttribute('data-sequence');
  gfArtNavigation.hidden = true;
  gfArtImage.alt = 'イラスト';
  gfArtImage.src = src;
  gfArtViewer.showModal();
  playInterfaceSound('open');
}

function gfOpenArtSequence(sources, index, trigger, labels) {
  if (!sources.length) return;
  gfArtSequence = {sources,index,trigger,labels};
  gfArtPointer = undefined;
  gfArtBackdropPress = undefined;
  gfArtWheel = {time: 0, distance: 0, moved: false};
  gfArtViewer.setAttribute('data-sequence', '');
  gfArtNavigation.hidden = sources.length < 2;
  gfShowArtFrame();
  gfArtViewer.showModal();
  playInterfaceSound('open');
}

function gfShowArtFrame(direction = 0) {
  const {sources,index,labels} = gfArtSequence;
  gfArtTransition?.cancel();
  gfArtImage.src = sources[index];
  gfArtImage.alt = labels?.[index] || '制作素材 ' + (index + 1);
  gfArtCount.textContent = (index + 1) + ' / ' + sources.length;
  if (direction && !gfArtMotion.matches) {
    gfArtTransition = gfArtImage.animate(
      [{opacity: .65, transform: `translateX(${direction * 20}px)`}, {opacity: 1, transform: 'none'}],
      {duration: 160, easing: 'ease-out'}
    );
  }
}

function gfStepArt(direction) {
  if (!gfArtSequence || gfArtSequence.sources.length < 2) return;
  const {sources,index} = gfArtSequence;
  gfArtSequence.index = (index + direction + sources.length) % sources.length;
  gfShowArtFrame(direction);
  playInterfaceSound(direction < 0 ? 'previous' : 'next');
}

document.getElementById('gfCloseArt').addEventListener('click', () => gfArtViewer.close());
document.getElementById('gfArtPrev').addEventListener('click', () => gfStepArt(-1));
document.getElementById('gfArtNext').addEventListener('click', () => gfStepArt(1));
function gfIsArtBackdrop(event) {
  if (event.target !== gfArtViewer) return false;
  const rect = gfArtViewer.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX >= rect.right ||
    event.clientY < rect.top || event.clientY >= rect.bottom;
}
gfArtViewer.addEventListener('pointerdown', event => {
  gfArtBackdropPress = gfArtSequence && gfIsArtBackdrop(event) ? event.pointerId : undefined;
});
gfArtViewer.addEventListener('pointerup', event => {
  if (gfArtBackdropPress === event.pointerId && gfIsArtBackdrop(event)) {
    event.preventDefault();
    gfArtViewer.close();
  }
  gfArtBackdropPress = undefined;
});
gfArtViewer.addEventListener('pointercancel', () => { gfArtBackdropPress = undefined; });
gfArtViewer.addEventListener('click', event => {
  if (!gfArtSequence && event.target === gfArtImage) gfArtViewer.close();
});
gfArtViewer.addEventListener('close', () => {
  if (gfArtViewer.open) return;
  playInterfaceSound('close');
  gfArtTransition?.cancel();
  const trigger = gfArtSequence?.trigger;
  gfArtSequence = gfArtPointer = undefined;
  gfArtViewer.removeAttribute('data-sequence');
  gfArtNavigation.hidden = true;
  if (trigger?.isConnected) trigger.focus({preventScroll:true});
});
gfArtViewer.addEventListener('keydown', event => {
  if (!gfArtSequence || event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  event.stopPropagation();
  gfStepArt(event.key === 'ArrowLeft' ? -1 : 1);
});

gfArtImage.addEventListener('pointerdown', event => {
  if (!gfArtSequence || gfArtSequence.sources.length < 2 || !event.isPrimary || event.button !== 0) return;
  gfArtPointer = {id: event.pointerId, x: event.clientX, y: event.clientY};
  gfArtImage.setPointerCapture(event.pointerId);
});
gfArtImage.addEventListener('pointerup', event => {
  if (gfArtPointer?.id !== event.pointerId) return;
  const dx = event.clientX - gfArtPointer.x;
  const dy = event.clientY - gfArtPointer.y;
  gfArtPointer = undefined;
  if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.2) gfStepArt(dx < 0 ? 1 : -1);
});
for (const type of ['pointercancel','lostpointercapture']) {
  gfArtImage.addEventListener(type, event => {
    if (gfArtPointer?.id === event.pointerId) gfArtPointer = undefined;
  });
}

gfArtViewer.addEventListener('wheel', event => {
  if (!gfArtSequence || event.ctrlKey) return;
  event.preventDefault();
  const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
  if (!delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;
  const now = performance.now();
  if (now - gfArtWheel.time > 160 || Math.sign(delta) !== Math.sign(gfArtWheel.distance)) {
    gfArtWheel.distance = 0;
    gfArtWheel.moved = false;
  }
  gfArtWheel.time = now;
  gfArtWheel.distance += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerWidth : 1);
  if (!gfArtWheel.moved && Math.abs(gfArtWheel.distance) >= 32) {
    gfArtWheel.moved = true;
    gfStepArt(gfArtWheel.distance > 0 ? 1 : -1);
  }
}, {passive:false});
