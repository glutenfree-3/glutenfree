'use strict';

const field = id => document.getElementById(id);
const dropZone = field('galleryDrop');
const picker = field('galleryFile');
const title = field('galleryTitle');
const destination = field('galleryDestination');
const uploadTarget = field('galleryUploadTarget');
const status = field('galleryStatus');
const preview = field('galleryPreview');
const download = field('galleryDownload');
const publish = field('galleryPublish');
const formats = ['image/jpeg', 'image/png', 'image/webp'];
let prepared = [];
let selection = 0;
let queuedFiles = [];
let processing = false;
let pastedCount = 0;
const clearQueue = field('galleryClearQueue');
let batchMode = false;
let zipVersion = 0;
let zipURL;
let makingZip = false;
const batchList = field('galleryBatchList');
const batchDownload = field('galleryBatchDownload');
const zipLink = field('galleryDownloadZip');

function cleanTitle(value) {
  return value.normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f-\u009f#%<>:"/\\|?*]/g, ' ')
    .replace(/-{2,}/g, '–').replace(/\s+/g, ' ').trim().slice(0, 48).trim();
}

function artworkName(artwork) {
  return cleanTitle(artwork.label) || artwork.fallback;
}

function artworkFilename(artwork) {
  const [, id] = destination.value.split(':');
  return id + '--' + artwork.prefix + '--' + artworkName(artwork) + '.png';
}

function discardZip() {
  zipVersion++;
  if (zipURL) URL.revokeObjectURL(zipURL);
  zipURL = undefined;
  zipLink.removeAttribute('href');
  zipLink.hidden = true;
  field('galleryZipStatus').textContent = '';
}

function updateTitle() {
  if (!prepared.length) return;
  const [collection] = destination.value.split(':');
  const folder = collection === 'movie' ? 'movie-extras' : 'gallery-uploads';
  uploadTarget.href = 'https://github.com/glutenfree-3/glutenfree/upload/main/images/' + folder;
  for (const artwork of prepared) {
    (artwork.download ?? download).download = artworkFilename(artwork);
  }
  if (!batchMode) field('galleryCaption').textContent = artworkName(prepared[0]);
  discardZip();
}

async function stripPngMetadata(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const parts = [bytes.subarray(0, 8)];
  const required = new Set(['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND']);
  for (let offset = 8; offset + 12 <= bytes.length;) {
    const end = offset + 12 + view.getUint32(offset);
    if (end > bytes.length) break;
    const type = String.fromCharCode(...bytes.subarray(offset + 4, offset + 8));
    if (required.has(type)) parts.push(bytes.subarray(offset, end));
    if (type === 'IEND') return new Blob(parts, {type: 'image/png'});
    offset = end;
  }
  throw new Error('PNGを作成できませんでした。');
}

async function prepareArtwork(file) {
  if (!formats.includes(file.type) || file.size > 20_000_000) {
    throw new Error('20 MB以下のJPG・PNG・WebPを選択してください。');
  }
  const original = URL.createObjectURL(file);
  const canvas = document.createElement('canvas');
  try {
    const image = new Image();
    image.src = original;
    await image.decode();
    const {naturalWidth: width, naturalHeight: height} = image;
    if (!width || !height || width * height > 24_000_000) throw new Error('2,400万画素以下の画像を選択してください。');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('このブラウザでは画像を処理できませんでした。');
    context.drawImage(image, 0, 0);
    const encoded = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!encoded) throw new Error('PNGを作成できませんでした。');
    const blob = await stripPngMetadata(encoded);
    if (blob.size > 24_000_000) throw new Error('公開用PNGが24 MBを超えました。ひと回り小さい画像を選択してください。');
    const prefix = new Date().toISOString().replace(/\D/g, '').slice(0, 17) + '-' + crypto.randomUUID().slice(0, 8);
    const fallback = cleanTitle(file.name.replace(/\.[^.]+$/, '')) || 'イラスト';
    return {blob,prefix,fallback,width,height};
  } finally {
    URL.revokeObjectURL(original);
    canvas.width = canvas.height = 0;
  }
}

function addBatchPreview(artwork) {
  const row = document.createElement('li');
  const image = new Image();
  image.src = artwork.url;
  image.alt = '';
  const label = document.createElement('label');
  label.textContent = 'イラスト名';
  artwork.input = document.createElement('input');
  artwork.input.maxLength = 48;
  artwork.input.value = artwork.label || artwork.fallback;
  artwork.input.addEventListener('input', () => {
    artwork.label = artwork.input.value;
    updateTitle();
  });
  label.append(artwork.input);
  artwork.download = document.createElement('a');
  artwork.download.href = artwork.url;
  artwork.download.download = artworkFilename(artwork);
  artwork.download.textContent = 'PNGを保存';
  const actions = document.createElement('div');
  actions.className = 'gallery-queue-actions';
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'secondary';
  remove.textContent = '一覧から外す';
  remove.addEventListener('click', () => {
    const index = prepared.indexOf(artwork);
    if (index < 0) return;
    prepared.splice(index, 1);
    URL.revokeObjectURL(artwork.url);
    renderPrepared();
    if (!processing) showQueueStatus();
    field('galleryQueueControls').hidden ? dropZone.focus() : clearQueue.focus();
  });
  actions.append(artwork.download,remove);
  row.append(image,label,actions);
  batchList.append(row);
}

function renderPrepared() {
  const first = prepared[0];
  batchMode = prepared.length > 1;
  batchList.replaceChildren();
  batchList.hidden = !batchMode;
  field('galleryTitleField').hidden = batchMode;
  download.hidden = batchMode;
  batchDownload.hidden = !batchMode;
  field('galleryPublishHelp').hidden = batchMode;
  field('galleryBatchHelp').hidden = !batchMode;
  field('galleryQueueControls').hidden = !first && !processing;
  field('galleryQueueCount').textContent = prepared.length + '枚 準備済み';
  publish.hidden = !first || processing;
  preview.hidden = !first || batchMode;
  if(batchMode){
    for(const artwork of prepared)addBatchPreview(artwork);
    field('galleryImage').removeAttribute('src');
  }else if(first){
    title.value = first.label;
    download.href = first.url;
    field('galleryImage').src = first.url;
  }else{
    title.value = '';
    download.removeAttribute('href');
    field('galleryImage').removeAttribute('src');
  }
  if(first)updateTitle();
  else discardZip();
}
function showQueueStatus(failures = []) {
  const ready = prepared.length ? `${prepared.length}枚の公開用PNGを準備しました。続けて貼り付けできます。` : '画像を選択してください。';
  status.textContent = [ready,...failures].join('\n');
}

async function prepareArtworks(files) {
  if (!files.length) return;
  queuedFiles.push(...files);
  if (processing) return;
  processing = true;
  field('galleryQueueControls').hidden = false;
  publish.hidden = true;
  discardZip();
  let failures = [];
  while (queuedFiles.length) {
    const current = selection;
    const file = queuedFiles.shift();
    status.textContent = 'メタデータを除去しています… 準備待ち ' + (queuedFiles.length + 1) + '枚';
    try {
      const artwork = await prepareArtwork(file);
      if (current !== selection) { failures = []; continue; }
      artwork.url = URL.createObjectURL(artwork.blob);
      artwork.label = '';
      prepared.push(artwork);
    } catch (error) {
      if (current !== selection) { failures = []; continue; }
      const reason = error instanceof DOMException ? '画像を読み込めませんでした。' : error.message;
      failures.push(file.name + ' — ' + reason);
    }
  }
  processing = false;
  renderPrepared();
  showQueueStatus(failures);
}

function renamePasted(file) {
  const ext = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1];
  return new File([file], '貼り付けたイラスト ' + (++pastedCount) + '.' + ext, {type:file.type});
}

clearQueue.addEventListener('click', () => {
  selection++;
  queuedFiles = [];
  for (const artwork of prepared) URL.revokeObjectURL(artwork.url);
  prepared = [];
  pastedCount = 0;
  renderPrepared();
  showQueueStatus();
  dropZone.focus();
});
field('galleryUpload').addEventListener('submit', event => event.preventDefault());
title.addEventListener('input', () => {
  if(prepared[0] && !batchMode)prepared[0].label=title.value;
  updateTitle();
});
destination.addEventListener('change', updateTitle);
picker.addEventListener('change', () => {
  prepareArtworks(Array.from(picker.files));
  picker.value = '';
});
document.addEventListener('paste', event => {
  if (event.target.closest?.('input:not([type="file"]), textarea, [contenteditable]')) return;
  const clipboardItems = Array.from(event.clipboardData?.items || []);
  const images = clipboardItems.filter(item => item.kind === 'file' && formats.includes(item.type))
    .map(item => item.getAsFile()).filter(Boolean);
  if(!images.length) images.push(...Array.from(event.clipboardData?.files || []).filter(file=>formats.includes(file.type)));
  if (!images.length) return;
  event.preventDefault();
  prepareArtworks(images.map(renamePasted));
});

field('galleryPaste').addEventListener('click', async () => {
  const current = selection;
  try {
    const items = await navigator.clipboard.read();
    const images = [];
    for (const item of items) {
      const type = formats.find(format => item.types.includes(format));
      if (!type) continue;
      const blob = await item.getType(type);
      if (current !== selection) return;
      images.push(renamePasted(blob.type===type?blob:new Blob([blob],{type})));
    }
    if (images.length) {
      prepareArtworks(images);
      return;
    }
    if (current === selection) status.textContent = 'コピーした画像が見つかりませんでした。';
  } catch {
    if (current !== selection) return;
    dropZone.focus();
    status.textContent = '画像をコピーし、この欄で Ctrl+V または ⌘V を使ってください。';
  }
});

for (const type of ['dragenter', 'dragover', 'dragleave', 'drop']) {
  dropZone.addEventListener(type, event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    dropZone.toggleAttribute('data-drag', type === 'dragenter' || type === 'dragover');
    if (type === 'drop') prepareArtworks(Array.from(event.dataTransfer.files));
  });
}

fetch('../../data/movie-inventory.json', {cache: 'no-cache'}).then(response => {
  if (!response.ok) throw new Error();
  return response.json();
}).then(movies => {
  const group = field('galleryMovieDestinations');
  for (const movie of movies.sort((a, b) => a.sortOrder - b.sortOrder)) {
    if (movie.locked || !movie.youtubeId || !/^[a-z0-9-]+$/.test(movie.id)) continue;
    const option = document.createElement('option');
    option.value = 'movie:' + movie.id;
    option.textContent = movie.title;
    group.append(option);
    field('galleryManageMovies').append(new Option(movie.title, option.value));
  }
  group.hidden = group.childElementCount === 0;
  field('galleryManageMovies').hidden = group.hidden;
}).catch(() => {
  // Gallery destinations remain available when the movie list cannot be loaded.
});

const manageCharacter = field('galleryManageCharacter');
const manageList = field('galleryManageList');
const manageStatus = field('galleryManageStatus');
const removeDialog = field('galleryRemoveDialog');
const repo = 'https://github.com/glutenfree-3/glutenfree/';
const artworkOrderFile = 'https://api.github.com/repos/glutenfree-3/glutenfree/contents/data/artwork-order.json?ref=main';
const orderDraft = new Map();
const managedArtworks = new Map([['home', gfArtworkOrder.home]]);
const orderStatus = field('galleryOrderStatus');
const orderOutput = field('galleryOrderOutput');
const orderResult = field('galleryOrderResult');
const orderPrepare = field('galleryPrepareOrder');
let loadedOrder;
let orderLoading = true;
let preparingOrder = false;
let removeTrigger;
let orderDrag;
const gallerySourcesReady = new Map();

for (const option of destination.querySelectorAll('option[value^="gallery:"]')) {
  field('galleryManageCharacters').append(new Option(option.textContent, option.value));
}

function uploadRemovalURL(src, collection) {
  const match = /^images\/(gallery-uploads|movie-extras)\/([^/?#]+\.png)$/.exec(src);
  const expected = collection === 'gallery' ? 'gallery-uploads' : 'movie-extras';
  if (!match || match[1] !== expected) return '';
  try {
    const filename = decodeURIComponent(match[2]);
    if (/[\/\\\u0000-\u001f\u007f]/.test(filename)) return '';
    return repo + 'delete/main/images/' + expected + '/' + encodeURIComponent(filename);
  } catch {
    return '';
  }
}

function openGalleryRemoval(artwork, button) {
  removeTrigger = button;
  field('galleryRemoveTitle').textContent = '「' + artwork.name + '」を削除';
  const help = field('galleryRemoveHelp');
  const link = field('galleryRemoveLink');
  help.textContent = '追加した画像ファイルを削除します。GitHubで対象を確認し、Commit changes を押して確定してください。';
  link.href = artwork.deleteURL;
  link.textContent = 'GitHubで削除を確認 ↗';
  removeDialog.showModal();
}

field('galleryRemoveCancel').addEventListener('click', () => removeDialog.close());
removeDialog.addEventListener('close', () => {
  removeTrigger?.focus();
  removeTrigger = undefined;
});

function getManagedArtworks(key) {
  return managedArtworks.get(key) ?? [];
}

function orderedManageArtworks(key) {
  return gfArtworkOrder.arrange(getManagedArtworks(key),
    orderDraft.get(key) ?? loadedOrder?.[key]);
}

function updateOrderPublishState() {
  orderPrepare.disabled = !loadedOrder || preparingOrder || !orderDraft.size;
}

function moveManagedArtwork(key, from, offset, restoreFocus = true) {
  if (!loadedOrder || preparingOrder || !offset) return;
  const rows = orderedManageArtworks(key);
  const to = from + offset;
  if (to < 0 || to >= rows.length) return;
  const [row] = rows.splice(from, 1);
  rows.splice(to, 0, row);
  const ids = list => list.map(artwork => gfArtworkOrder.id(artwork.src));
  const paths = ids(rows);
  const original = ids(gfArtworkOrder.arrange(getManagedArtworks(key), loadedOrder[key]));
  if (sameOrder(paths, original)) orderDraft.delete(key);
  else orderDraft.set(key, paths);
  orderResult.hidden = true;
  orderOutput.value = '';
  orderStatus.textContent = orderDraft.size ? orderDraft.size + '件の掲載先に未公開の変更があります。' : '公開する変更はありません。';
  renderManagedGallery();
  if (!restoreFocus) return;
  const target = manageList.children[to];
  (target.querySelector(offset < 0 ? '.gallery-move-up:not(:disabled)' : '.gallery-move-down:not(:disabled)')
    ?? target.querySelector('.gallery-move:not(:disabled)'))?.focus({preventScroll:true});
}

function renderManagedGallery() {
  cancelOrderDrag();
  const key = manageCharacter.value;
  const type = key.split(':')[0];
  field('galleryManageHelp').textContent = type === 'home'
    ? '⠿ をドラッグするか、↑ ↓ で並べ替えます。HOMEの背景は並べ替え専用です。'
    : '⠿ をドラッグするか、↑ ↓ で並べ替えます。画像を消すには、各行の「削除」からGitHubで確定してください。';
  const visible = orderedManageArtworks(key);
  manageList.replaceChildren(...visible.map((artwork, index) => {
    const row = document.createElement('li');
    const handle = document.createElement('span');
    handle.className = 'gallery-order-handle';
    handle.textContent = '⠿';
    handle.title = 'ドラッグで並べ替え';
    handle.setAttribute('aria-hidden', 'true');
    if (!loadedOrder || preparingOrder || visible.length < 2) handle.setAttribute('data-disabled', '');
    const image = document.createElement('img');
    image.src = '../../' + artwork.src;
    image.alt = '';
    image.loading = 'lazy';
    const caption = document.createElement('span');
    caption.textContent = (index + 1) + '. ' + artwork.name;
    const actions = document.createElement('div');
    actions.className = 'gallery-manage-actions';
    for (const [offset, text, direction] of [[-1,'↑','up'],[1,'↓','down']]) {
      const move = document.createElement('button');
      move.className = 'secondary gallery-move gallery-move-' + direction;
      move.type = 'button';
      move.textContent = text;
      move.setAttribute('aria-label', artwork.name + (offset < 0 ? 'を上へ移動' : 'を下へ移動'));
      move.disabled = !loadedOrder || preparingOrder || index + offset < 0 || index + offset >= visible.length;
      move.addEventListener('click', () => moveManagedArtwork(key, index, offset));
      actions.append(move);
    }
    if (artwork.deleteURL) {
      const remove = document.createElement('button');
      remove.className = 'secondary gallery-remove';
      remove.type = 'button';
      remove.textContent = '削除';
      remove.setAttribute('aria-label', artwork.name + 'を削除');
      remove.addEventListener('click', () => openGalleryRemoval(artwork, remove));
      actions.append(remove);
    }
    row.append(handle, image, caption, actions);
    return row;
  }));
  const ready = type === 'home' ? true : gallerySourcesReady.get(type);
  manageStatus.textContent = orderLoading || ready === undefined ? '掲載中のイラストを読み込み中…'
    : !ready ? '一覧を取得できませんでした。再読み込みして確認してください。'
    : visible.length ? visible.length + '枚掲載中'
    : 'この掲載先にイラストはありません。';
  updateOrderPublishState();
}

function sameOrder(first, second) {
  return JSON.stringify(first ?? []) === JSON.stringify(second ?? []);
}

function cancelOrderDrag() {
  if (!orderDrag) return;
  const {row, marker, frame} = orderDrag;
  orderDrag = undefined;
  cancelAnimationFrame(frame);
  row.removeAttribute('data-order-dragging');
  marker?.removeAttribute('data-order-drop');
}

function showOrderDrop() {
  if (!orderDrag?.active) return;
  const viewport = window.visualViewport;
  const edge = viewport?.height ?? innerHeight;
  const y = orderDrag.y;
  let scroll = 0;
  if (y < 48) scroll = -10;
  else if (y > edge - 48) scroll = 10;
  if (scroll) window.scrollBy({top: scroll, behavior: 'instant'});

  const others = [...manageList.children].filter(row => row !== orderDrag.row);
  let to = others.findIndex(row => {
    const rect = row.getBoundingClientRect();
    return y < rect.top + rect.height / 2;
  });
  if (to < 0) to = others.length;
  orderDrag.to = to;
  const marker = others[to] ?? others.at(-1);
  orderDrag.marker?.removeAttribute('data-order-drop');
  orderDrag.marker = marker;
  marker?.setAttribute('data-order-drop', to < others.length ? 'before' : 'after');
  if (scroll) orderDrag.frame = requestAnimationFrame(showOrderDrop);
}

manageList.addEventListener('pointerdown', event => {
  if (orderDrag || !event.isPrimary || event.button !== 0) return;
  const handle = event.target.closest('.gallery-order-handle:not([data-disabled])');
  if (!handle) return;
  const row = handle.closest('li');
  const from = [...manageList.children].indexOf(row);
  orderDrag = {id:event.pointerId, key:manageCharacter.value, row, from, to:from, start:event.clientY};
  handle.setPointerCapture(event.pointerId);
});

manageList.addEventListener('pointermove', event => {
  if (orderDrag?.id !== event.pointerId) return;
  if (!orderDrag.active && Math.abs(event.clientY - orderDrag.start) < 5) return;
  event.preventDefault();
  orderDrag.active = true;
  orderDrag.y = event.clientY;
  orderDrag.row.setAttribute('data-order-dragging', '');
  cancelAnimationFrame(orderDrag.frame);
  showOrderDrop();
});

manageList.addEventListener('pointerup', event => {
  if (orderDrag?.id !== event.pointerId) return;
  const {key, from, to, active} = orderDrag;
  cancelOrderDrag();
  if (active && key === manageCharacter.value) moveManagedArtwork(key, from, to - from, false);
});
for (const type of ['pointercancel','lostpointercapture']) {
  manageList.addEventListener(type, event => {
    if (orderDrag?.id === event.pointerId) cancelOrderDrag();
  });
}
document.addEventListener('keydown', event => {
  if (orderDrag && event.key === 'Escape') cancelOrderDrag();
});

manageCharacter.addEventListener('change', renderManagedGallery);

for (const [type, file] of [['gallery','gallery-artwork.json'], ['movie','movie-extras.json']]) {
  fetch('../../data/' + file, {cache: 'no-cache'}).then(response => {
    if (!response.ok) throw new Error('Gallery index unavailable');
    return response.json();
  }).then(artworks => {
    const groups = new Map();
    for (const item of artworks) {
      const {src,name,character='midori',movie} = item ?? {};
      if (typeof src !== 'string' || typeof name !== 'string') continue;
      const id = type === 'gallery' ? character : movie;
      if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) continue;
      const key = type + ':' + id;
      const deleteURL = uploadRemovalURL(src, type);
      if (!deleteURL) continue;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({src,name,deleteURL});
    }
    for (const [key, items] of groups) managedArtworks.set(key, items);
    gallerySourcesReady.set(type, true);
  }).catch(() => {
    gallerySourcesReady.set(type, false);
  }).finally(renderManagedGallery);
}

gfArtworkOrder.load().then(order => {
  loadedOrder = order;
}).catch(error => {
  orderStatus.textContent = error instanceof SyntaxError
    ? '公開中の表示順データに形式エラーがあります。GitHubで、既存の内容をすべて置き換えているか確認してください。'
    : '公開中の表示順を読み込めませんでした。再読み込みしてください。';
}).finally(() => {
  orderLoading = false;
  renderManagedGallery();
});

orderPrepare.addEventListener('click', async () => {
  if (preparingOrder || !loadedOrder || !orderDraft.size) return;
  preparingOrder = true;
  orderResult.hidden = true;
  orderStatus.textContent = 'GitHubの最新の表示順を確認しています…';
  renderManagedGallery();
  try {
    const response = await fetch(artworkOrderFile, {cache: 'no-cache'});
    if (!response.ok) throw new Error('Artwork order unavailable');
    const file = await response.json();
    if (file.encoding !== 'base64') throw new Error('Invalid source format');
    const bytes = Uint8Array.from(atob(file.content), char => char.charCodeAt(0));
    const current = gfArtworkOrder.parseText(new TextDecoder().decode(bytes));
    for (const key of orderDraft.keys()) {
      if (!sameOrder(current[key], loadedOrder[key])) {
        orderStatus.textContent = 'この掲載先の表示順はGitHubで先に更新されています。再読み込みしてから並べ替えてください。';
        return;
      }
    }
    for (const [key, paths] of orderDraft) current[key] = paths;
    orderOutput.value = JSON.stringify(current, null, 2) + '\n';
    orderResult.hidden = false;
    orderStatus.textContent = '公開用データを用意しました。GitHubで確定するとサイトに反映されます。';
    field('galleryCopyOrder').focus();
  } catch (error) {
    orderStatus.textContent = error instanceof SyntaxError
      ? 'GitHubの表示順データに形式エラーがあります。データを追記せず、全文を置き換えてください。'
      : 'GitHubの最新データを確認できませんでした。時間をおいて再試行してください。';
  } finally {
    preparingOrder = false;
    renderManagedGallery();
  }
});

field('galleryCopyOrder').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(orderOutput.value);
    orderStatus.textContent = 'コピーしました。GitHubの編集画面で、既存の内容をすべて置き換えてください。';
  } catch {
    orderOutput.focus();
    orderOutput.select();
    orderStatus.textContent = '選択したテキストをコピーし、GitHubの編集画面で既存の内容をすべて置き換えてください。';
  }
});

// PNG data is already compressed. Store it unchanged in a UTF-8 ZIP.
const crcTable = Uint32Array.from({length: 256}, (_, value) => {
  for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
  return value;
});

async function makeGalleryZip(entries) {
  const limit = 0xffffffff;
  const files = [];
  const directory = [];
  const encoder = new TextEncoder();
  let offset = 0;
  let directorySize = 0;
  const now = new Date();
  const dosDate = (Math.min(127, Math.max(0, now.getFullYear()-1980)) << 9) | ((now.getMonth()+1) << 5) | now.getDate();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  if (entries.length > 0xffff) throw new Error('画像をいくつかのグループに分けてください。');
  for (const {name,blob} of entries) {
    const filename = encoder.encode(name);
    const size = blob.size;
    if (offset + directorySize + size + 98 + filename.length * 2 > limit) {
      throw new Error('ZIPが大きすぎます。画像をいくつかのグループに分けてください。');
    }
    let crc = 0xffffffff;
    for (const byte of new Uint8Array(await blob.arrayBuffer())) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
    crc = (crc ^ 0xffffffff) >>> 0;
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true);
    local.setUint16(10, dosTime, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, size, true);
    local.setUint32(22, size, true);
    local.setUint16(26, filename.length, true);
    files.push(local.buffer, filename, blob);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    new Uint8Array(central.buffer, 6, 24).set(new Uint8Array(local.buffer, 4, 24));
    central.setUint32(42, offset, true);
    directory.push(central.buffer, filename);
    directorySize += central.byteLength + filename.length;
    offset += local.byteLength + filename.length + size;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...files, ...directory, end.buffer], {type: 'application/zip'});
}

const zipButton = field('galleryMakeZip');
const zipStatus = field('galleryZipStatus');
zipButton.addEventListener('click', async () => {
  if (processing || !batchMode || !prepared.length || makingZip) return;
  discardZip();
  const version = zipVersion;
  makingZip = true;
  zipButton.disabled = true;
  zipStatus.textContent = 'ZIPを作成しています…';
  try {
    const zip = await makeGalleryZip(prepared.map(artwork => ({name: artworkFilename(artwork), blob: artwork.blob})));
    if (version !== zipVersion) return;
    zipURL = URL.createObjectURL(zip);
    zipLink.href = zipURL;
    zipLink.hidden = false;
    zipStatus.textContent = 'ZIPを作成しました。';
    zipLink.focus();
  } catch (error) {
    if (version === zipVersion) zipStatus.textContent = error.message;
  } finally {
    makingZip = false;
    zipButton.disabled = false;
  }
});
