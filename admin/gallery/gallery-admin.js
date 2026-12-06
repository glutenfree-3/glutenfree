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
  return cleanTitle(artwork.input?.value ?? title.value) || artwork.fallback;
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
  artwork.input.value = artwork.fallback;
  artwork.input.addEventListener('input', updateTitle);
  label.append(artwork.input);
  artwork.download = document.createElement('a');
  artwork.download.href = artwork.url;
  artwork.download.download = artworkFilename(artwork);
  artwork.download.textContent = 'PNGを保存';
  row.append(image,label,artwork.download);
  batchList.append(row);
}

async function prepareArtworks(files) {
  if (!files.length) return;
  const current = ++selection;
  for (const artwork of prepared) URL.revokeObjectURL(artwork.url);
  prepared = [];
  batchMode = files.length > 1;
  discardZip();
  publish.hidden = true;
  preview.hidden = true;
  batchList.replaceChildren();
  batchList.hidden = !batchMode;
  field('galleryTitleField').hidden = batchMode;
  download.hidden = batchMode;
  batchDownload.hidden = !batchMode;
  field('galleryPublishHelp').hidden = batchMode;
  field('galleryBatchHelp').hidden = !batchMode;
  download.removeAttribute('href');
  field('galleryImage').removeAttribute('src');

  const failures = [];
  for (const [index,file] of files.entries()) {
    status.textContent = batchMode
      ? `メタデータを除去しています… ${index + 1} / ${files.length}`
      : '画素を読み込み、メタデータを除去しています…';
    try {
      const artwork = await prepareArtwork(file);
      if (current !== selection) return;
      artwork.url = URL.createObjectURL(artwork.blob);
      prepared.push(artwork);
      if (batchMode) addBatchPreview(artwork);
    } catch (error) {
      if (current !== selection) return;
      const reason = error instanceof DOMException ? '画像を読み込めませんでした。' : error.message;
      failures.push(batchMode ? file.name + ' — ' + reason : reason);
    }
  }
  if (prepared.length) {
    if (!batchMode) {
      download.href = prepared[0].url;
      field('galleryImage').src = prepared[0].url;
      preview.hidden = false;
    }
    updateTitle();
    publish.hidden = false;
  }
  const result = !prepared.length ? '' : batchMode
    ? prepared.length + '枚の公開用PNGを作成しました。'
    : '公開用PNGを作成しました。' + prepared[0].width + ' × ' + prepared[0].height + ' px';
  status.textContent = [result,...failures].filter(Boolean).join('\n');
}

field('galleryUpload').addEventListener('submit', event => event.preventDefault());
title.addEventListener('input', updateTitle);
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
  if (!images.length) return;
  event.preventDefault();
  prepareArtworks(images);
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
      const extension = type === 'image/jpeg' ? 'jpg' : type.split('/')[1];
      images.push(new File([blob], '貼り付けたイラスト' + (images.length ? ' ' + (images.length + 1) : '') + '.' + extension, {type}));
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
  }
  group.hidden = group.childElementCount === 0;
}).catch(() => {
  // Gallery destinations remain available when the movie list cannot be loaded.
});

const manageCharacter = field('galleryManageCharacter');
const manageList = field('galleryManageList');
const manageStatus = field('galleryManageStatus');
const removeDialog = field('galleryRemoveDialog');
const repo = 'https://github.com/glutenfree-3/glutenfree/';
const gallerySources = [
  {type: 'featured', file: 'gallery-featured.json'},
  {type: 'upload', file: 'gallery-artwork.json'}
];
const managedArtworks = [];
let manageLoading = true;
let manageFailures = 0;
let removeTrigger;

for (const option of destination.querySelectorAll('option[value^="gallery:"]')) {
  const filter = new Option(option.textContent, option.value.slice('gallery:'.length));
  manageCharacter.append(filter);
}

function uploadRemovalURL(src) {
  const match = /^images\/gallery-uploads\/([^/?#]+\.png)$/.exec(src);
  if (!match) return '';
  try {
    const filename = decodeURIComponent(match[1]);
    if (/[\/\\\u0000-\u001f\u007f]/.test(filename)) return '';
    return repo + 'delete/main/images/gallery-uploads/' + encodeURIComponent(filename);
  } catch {
    return '';
  }
}

function openGalleryRemoval(artwork, button) {
  removeTrigger = button;
  field('galleryRemoveTitle').textContent = '「' + artwork.name + '」をギャラリーから削除';
  const help = field('galleryRemoveHelp');
  const link = field('galleryRemoveLink');
  help.textContent = artwork.type === 'featured'
    ? 'この絵はギャラリーから外れますが、HOMEで使う画像は残ります。GitHubで Commit changes を押して確定してください。'
    : '追加した画像ファイルを削除します。GitHubで対象を確認し、Commit changes を押して確定してください。';
  link.href = artwork.deleteURL;
  link.textContent = 'GitHubで削除を確認 ↗';
  removeDialog.showModal();
}

field('galleryRemoveCancel').addEventListener('click', () => removeDialog.close());
removeDialog.addEventListener('close', () => {
  removeTrigger?.focus();
  removeTrigger = undefined;
});

function renderManagedGallery() {
  const visible = managedArtworks.filter(artwork => artwork.character === manageCharacter.value);
  manageList.replaceChildren(...visible.map(artwork => {
    const row = document.createElement('li');
    const image = document.createElement('img');
    image.src = '../../' + artwork.src;
    image.alt = '';
    image.loading = 'lazy';
    const caption = document.createElement('span');
    caption.textContent = artwork.name;
    const remove = document.createElement('button');
    remove.className = 'secondary gallery-remove';
    remove.type = 'button';
    remove.textContent = '削除';
    remove.setAttribute('aria-label', artwork.name + 'を削除');
    remove.addEventListener('click', () => openGalleryRemoval(artwork, remove));
    row.append(image, caption, remove);
    return row;
  }));
  manageStatus.textContent = manageLoading ? '掲載中のイラストを読み込み中…'
    : manageFailures ? '一部の一覧を取得できませんでした。再読み込みして確認してください。'
    : visible.length ? visible.length + '枚掲載中'
    : 'このキャラクターの掲載イラストはありません。';
}

manageCharacter.addEventListener('change', renderManagedGallery);
Promise.allSettled(gallerySources.map(async ({type,file}) => {
  const response = await fetch('../../data/' + file, {cache: 'no-cache'});
  if (!response.ok) throw new Error('Gallery index unavailable');
  return (await response.json()).flatMap(artwork => {
    const {src,name,character='midori'} = artwork ?? {};
    if (typeof src !== 'string' || typeof name !== 'string') return [];
    const preset = type === 'featured' && /^images\/visual-(\d{2})\.png(?:\?v=[a-z0-9-]+)?$/.exec(src);
    const deleteURL = type === 'featured'
      ? (preset && repo + 'delete/main/_data/gallery_presets/' + preset[1] + '.json')
      : uploadRemovalURL(src);
    return deleteURL ? [{type,src,name,character,deleteURL}] : [];
  });
})).then(results => {
  manageLoading = false;
  for (const result of results) {
    if (result.status === 'fulfilled') managedArtworks.push(...result.value);
    else manageFailures++;
  }
  renderManagedGallery();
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
  if (!batchMode || !prepared.length || makingZip) return;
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
